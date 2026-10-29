import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Camera,
  CameraOff,
  Eye,
  EyeOff,
  AlertTriangle,
  HandMetal,
  CheckCircle2,
  Layers,
  Video,
  Upload,
  Loader2,
  Disc,
} from "lucide-react";
import Button from "../common/Button";
import StatusBadge from "../common/StatusBadge";
import { useLanguage } from "../../context/LanguageContext";

// Seconds to wait after clicking "Capture Sign Frame" so both hands can get into position
const CAPTURE_DELAY_SECONDS = 3;

export default function CameraPlaceholder({
  cameraActive,
  setCameraActive,
  currentState = "ready",
  setCurrentState,
  mode = "static", // 'static' or 'continuous'
  onCapture,
  onRecordComplete,
  isProcessing = false,
}) {
  const [showLandmarks, setShowLandmarks] = useState(true);
  const [cameraError, setCameraError] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSecondsLeft, setRecordingSecondsLeft] = useState(5.0);
  const [recordingProgress, setRecordingProgress] = useState(0);
  const [captureCountdown, setCaptureCountdown] = useState(0);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const recordingTimerRef = useRef(null);
  const captureTimerRef = useRef(null);
  const fileInputRef = useRef(null);

  const { t } = useLanguage();

  // Stop camera tracks helper
  const stopMediaStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  // Handle start camera with real getUserMedia
  const handleStartCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator?.mediaDevices?.getUserMedia) {
        throw new Error(
          "Camera access requires a secure HTTPS context or localhost. On mobile browsers over Wi-Fi/LAN, camera access is restricted over plain HTTP.",
        );
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 30, max: 30 },
          facingMode: "user",
        },
        audio: false,
      });

      if (!stream) {
        throw new Error("No media stream returned by camera device.");
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => {});
      }

      setCameraActive(true);
      if (setCurrentState) setCurrentState("camera_active");
    } catch (err) {
      console.warn("Unable to access webcam:", err);
      const errMsg = err.message || "Camera access not granted";
      setCameraError(errMsg);
      setCameraActive(false);
      if (setCurrentState) setCurrentState("ready");
    }
  };

  // Handle stop camera
  const handleStopCamera = () => {
    // Cancel a pending capture countdown so it cannot fire after the camera is off
    if (captureTimerRef.current) {
      clearInterval(captureTimerRef.current);
      captureTimerRef.current = null;
    }
    setCaptureCountdown(0);

    stopMediaStream();
    if (isRecording) {
      stopRecordingSequence();
    }
    setCameraActive(false);
    setCameraError(null);
    if (setCurrentState) setCurrentState("ready");
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      stopMediaStream();
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
      if (captureTimerRef.current) clearInterval(captureTimerRef.current);
    };
  }, [stopMediaStream]);

  // Keep video ref in sync if cameraActive becomes true
  useEffect(() => {
    if (
      cameraActive &&
      streamRef.current &&
      videoRef.current &&
      !videoRef.current.srcObject
    ) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraActive]);

  // STATIC MODE: Capture single frame from video stream onto canvas
  const handleCaptureFrame = () => {
    if (!videoRef.current || !streamRef.current) {
      alert("Start the camera before capturing.");
      return;
    }

    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (blob && onCapture) {
          onCapture(blob);
        }
      },
      "image/jpeg",
      0.95,
    );
  };

  // STATIC MODE: Countdown first, then capture the frame
  const handleCaptureWithDelay = () => {
    if (captureCountdown > 0 || isProcessing) return;

    let remaining = CAPTURE_DELAY_SECONDS;
    setCaptureCountdown(remaining);

    captureTimerRef.current = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        setCaptureCountdown(remaining);
      } else {
        clearInterval(captureTimerRef.current);
        captureTimerRef.current = null;
        setCaptureCountdown(0);
        handleCaptureFrame();
      }
    }, 1000);
  };

  // CONTINUOUS MODE: 5-Second Video Sequence Recording
  const startRecordingSequence = () => {
    if (!streamRef.current) {
      const msg =
        cameraError ||
        "Active camera stream required to record video sequence. Please start the camera or upload a video file.";
      setCameraError(msg);
      alert(msg);
      return;
    }

    try {
      recordedChunksRef.current = [];

      // Select compatible video-only MIME type without requiring audio codecs
      const candidateMimeTypes = [
        "video/webm;codecs=vp8",
        "video/webm",
        "video/mp4",
        "video/quicktime",
      ];

      let selectedMimeType = null;
      if (
        typeof MediaRecorder !== "undefined" &&
        typeof MediaRecorder.isTypeSupported === "function"
      ) {
        for (const mime of candidateMimeTypes) {
          if (MediaRecorder.isTypeSupported(mime)) {
            selectedMimeType = mime;
            break;
          }
        }
      }

      let recorder;
      if (selectedMimeType) {
        recorder = new MediaRecorder(streamRef.current, {
          mimeType: selectedMimeType,
        });
      } else {
        recorder = new MediaRecorder(streamRef.current);
      }

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || selectedMimeType || "video/webm";
        const blob = new Blob(recordedChunksRef.current, { type: mimeType });
        if (setCurrentState) setCurrentState("processing");
        if (onRecordComplete) {
          onRecordComplete(blob);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start(500); // Collect slice every 500ms
      setIsRecording(true);
      setRecordingSecondsLeft(5.0);
      setRecordingProgress(0);
      if (setCurrentState) setCurrentState("processing");

      const startTime = Date.now();
      const totalDuration = 5000; // Exact 5.0 seconds

      recordingTimerRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, (totalDuration - elapsed) / 1000);
        const progress = Math.min(100, (elapsed / totalDuration) * 100);

        setRecordingSecondsLeft(Number(remaining.toFixed(1)));
        setRecordingProgress(progress);

        if (elapsed >= totalDuration) {
          clearInterval(recordingTimerRef.current);
          stopRecordingSequence();
        }
      }, 250);
    } catch (err) {
      console.error("Failed to start MediaRecorder:", err);
      alert("Could not record video sequence on this browser: " + err.message);
    }
  };

  const stopRecordingSequence = () => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  // Handle local file upload fallback (images for static, video for continuous)
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (mode === "static" && onCapture) {
      onCapture(file);
    } else if (mode === "continuous" && onRecordComplete) {
      onRecordComplete(file);
    }
    // reset input
    e.target.value = "";
  };

  const isStaticMode = mode === "static";

  return (
    <div className="flex flex-col h-full">
      {/* Viewport Frame */}
      <div className="relative w-full max-w-[640px] mx-auto aspect-[4/3] bg-slate-950 rounded-2xl border-2 border-slate-800 overflow-hidden flex flex-col justify-between p-3 sm:p-4 shadow-inner">
        {" "}
        {/* Top Viewport Header */}
        <div className="flex items-center justify-between z-10 gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <StatusBadge
              state={
                cameraActive
                  ? isRecording
                    ? "recording"
                    : currentState
                  : "ready"
              }
            />
            <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 bg-slate-900/80 px-1.5 sm:px-2 py-0.5 rounded border border-slate-800 truncate">
              {isStaticMode ? (
                <>
                  <span>MobileNetV2</span>
                  <span className="hidden sm:inline"> (Single Frame)</span>
                </>
              ) : (
                <>
                  <span>LSTM</span>
                  <span className="hidden sm:inline"> (5s Sequence)</span>
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setShowLandmarks(!showLandmarks)}
              disabled={!cameraActive}
              className={`px-1.5 sm:px-2 py-1 rounded text-[11px] sm:text-xs font-mono flex items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer ${
                showLandmarks && cameraActive
                  ? "bg-[var(--brand-soft)] text-[var(--brand-text)] border border-[var(--brand-border)]"
                  : "bg-slate-900/80 text-slate-400 border border-slate-800"
              }`}
              title="Toggle MediaPipe Keypoints Overlay"
              aria-label="Toggle MediaPipe Keypoints Overlay"
            >
              {showLandmarks ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">Landmarks</span>
              <span className="text-[10px] font-bold">
                {showLandmarks ? "ON" : "OFF"}
              </span>
            </button>
            <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 bg-slate-900/80 px-1.5 sm:px-2 py-0.5 rounded border border-slate-800">
              {cameraActive ? (
                isRecording ? (
                  "REC 5s"
                ) : (
                  <>
                    <span className="hidden sm:inline">30 FPS • </span>
                    <span>720p</span>
                  </>
                )
              ) : (
                "OFFLINE"
              )}
            </span>
          </div>
        </div>
        {/* Viewport Center Content: Live Video or Graphic Placeholder */}
        <div className="absolute inset-0 flex flex-col items-center justify-center select-none overflow-hidden">
          {/* Corner optical reticles */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-blue-500/40 rounded-tl z-20 pointer-events-none" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-blue-500/40 rounded-tr z-20 pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-blue-500/40 rounded-bl z-20 pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-blue-500/40 rounded-br z-20 pointer-events-none" />

          {/* Real Live Camera Video Feed (always rendered when stream active) */}
          <video
            ref={videoRef}
            playsInline
            muted
            autoPlay
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              cameraActive && streamRef.current && !cameraError
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          />

          {!cameraActive ? (
            /* Camera Off / Ready Placeholder */
            <div className="flex flex-col items-center justify-center p-6 text-center max-w-sm z-10">
              <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-4 shadow-lg">
                {cameraError ? (
                  <AlertTriangle className="w-10 h-10 text-amber-500 stroke-[1.5]" />
                ) : (
                  <Camera className="w-10 h-10 stroke-[1.5]" />
                )}
              </div>
              <h4 className="text-base font-bold text-slate-200">
                {cameraError
                  ? "Camera Unavailable"
                  : t("cameraPreview", "Camera Preview")}
              </h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {cameraError ? (
                  <span className="text-amber-400 font-medium">
                    {cameraError}
                  </span>
                ) : isStaticMode ? (
                  t(
                    "cameraPreviewHintStatic",
                    "Start camera to capture a single frame and recognize signs with MobileNetV2.",
                  )
                ) : (
                  t(
                    "cameraPreviewHintContinuous",
                    "Start camera to record a 5-second video sequence and recognize phrases with LSTM.",
                  )
                )}
              </p>
            </div>
          ) : (
            /* Camera Active Display with Simulated Overlays */
            <div className="relative w-full h-full flex flex-col items-center justify-center z-10 pointer-events-none">
              {/* Subtle camera scanline effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none opacity-40" />

              {/* Capture Countdown Overlay (static mode, shown on screen only, not in the captured image) */}
              {captureCountdown > 0 && (
                <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/30">
                  <span className="text-8xl font-extrabold text-white drop-shadow-lg">
                    {captureCountdown}
                  </span>
                </div>
              )}

              {/* Recording Overlay Countdown */}
              {isRecording && (
                <div className="absolute top-16 inset-x-0 flex flex-col items-center justify-center z-30 animate-in fade-in duration-200">
                  <div className="bg-rose-950/90 border-2 border-rose-500 text-white px-5 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md">
                    <span className="w-3.5 h-3.5 rounded-full bg-rose-500 animate-ping shrink-0" />
                    <div>
                      <div className="text-sm font-extrabold tracking-wide flex items-center gap-2">
                        <span>RECORDING SEQUENCE</span>
                        <span className="font-mono text-rose-300">
                          {recordingSecondsLeft}s
                        </span>
                      </div>
                      <div className="w-48 bg-rose-950 rounded-full h-1.5 mt-1.5 overflow-hidden border border-rose-800">
                        <div
                          className="bg-rose-500 h-full transition-all duration-100 ease-linear rounded-full"
                          style={{ width: `${recordingProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Hand/Sign Placeholder Graphic when no real stream or simulated */}
              {(!streamRef.current || cameraError) && (
                <div className="relative flex flex-col items-center justify-center">
                  {currentState === "no_hand_detected" ? (
                    <div className="p-6 rounded-2xl bg-rose-950/40 border border-rose-800/80 text-center max-w-xs animate-pulse">
                      <HandMetal className="w-12 h-12 text-rose-400 mx-auto mb-2 stroke-[1.5]" />
                      <p className="text-sm font-bold text-rose-200">
                        {t("noHandTitle", "No Hand Detected")}
                      </p>
                      <p className="text-xs text-rose-300/80 mt-1">
                        {t(
                          "noHandDesc",
                          "Please position your hand clearly in front of the camera.",
                        )}
                      </p>
                    </div>
                  ) : currentState === "low_confidence" ? (
                    <div className="p-6 rounded-2xl bg-amber-950/40 border border-amber-800/80 text-center max-w-xs">
                      <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-2 stroke-[1.5]" />
                      <p className="text-sm font-bold text-amber-200">
                        {t("lowConfTitle", "Uncertain Prediction")}
                      </p>
                      <p className="text-xs text-amber-300/80 mt-1">
                        {t(
                          "lowConfDesc",
                          "Low landmark confidence. Please perform the sign again.",
                        )}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      {/* Simulated hand skeleton keypoint visualization */}
                      {showLandmarks && (
                        <div className="relative w-56 h-56 flex items-center justify-center">
                          <svg className="w-full h-full" viewBox="0 0 200 200">
                            <line
                              x1="100"
                              y1="170"
                              x2="60"
                              y2="120"
                              stroke="#06b6d4"
                              strokeWidth="2"
                              strokeDasharray="3 3"
                            />
                            <line
                              x1="100"
                              y1="170"
                              x2="100"
                              y2="100"
                              stroke="#06b6d4"
                              strokeWidth="2"
                            />
                            <line
                              x1="100"
                              y1="170"
                              x2="140"
                              y2="120"
                              stroke="#06b6d4"
                              strokeWidth="2"
                              strokeDasharray="3 3"
                            />
                            <line
                              x1="100"
                              y1="100"
                              x2="80"
                              y2="50"
                              stroke="#10b981"
                              strokeWidth="2"
                            />
                            <line
                              x1="100"
                              y1="100"
                              x2="105"
                              y2="40"
                              stroke="#10b981"
                              strokeWidth="2"
                            />
                            <line
                              x1="100"
                              y1="100"
                              x2="130"
                              y2="55"
                              stroke="#10b981"
                              strokeWidth="2"
                            />

                            <circle cx="100" cy="170" r="5" fill="#38bdf8" />
                            <circle cx="60" cy="120" r="4" fill="#06b6d4" />
                            <circle cx="100" cy="100" r="5" fill="#38bdf8" />
                            <circle cx="140" cy="120" r="4" fill="#06b6d4" />
                            <circle cx="80" cy="50" r="4" fill="#10b981" />
                            <circle cx="105" cy="40" r="5" fill="#34d399" />
                            <circle cx="130" cy="55" r="4" fill="#10b981" />

                            <rect
                              x="45"
                              y="25"
                              width="110"
                              height="155"
                              fill="none"
                              stroke="#0ea5e9"
                              strokeWidth="1.5"
                              strokeDasharray="4 4"
                              rx="8"
                            />
                          </svg>

                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-6xl drop-shadow-md filter select-none opacity-85">
                              🤟
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="mt-2 text-center bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg shadow-sm">
                        <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t(
                            "landmarksLocked",
                            "MediaPipe Holistic: 21 Hand Keypoints Locked",
                          )}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Floating Overlay when Live Stream is active */}
              {streamRef.current &&
                !cameraError &&
                showLandmarks &&
                !isRecording &&
                captureCountdown === 0 && (
                  <div className="absolute bottom-6 bg-slate-900/80 backdrop-blur-xs border border-slate-700/60 px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-xs font-semibold text-slate-200">
                      Live Feed Active • Ready for{" "}
                      {isStaticMode ? "Snapshot" : "Sequence Recording"}
                    </span>
                  </div>
                )}
            </div>
          )}
        </div>
        {/* Viewport Bottom Overlay */}
        <div className="flex items-center justify-between z-10 pt-2 border-t border-slate-900 text-[10px] sm:text-[11px] text-slate-400 gap-2">
          <div className="flex items-center gap-1.5 truncate">
            <Layers className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span className="truncate">
              {isStaticMode
                ? "Single Frame Capture Feed"
                : "5-Second Continuous Sequence Feed"}
            </span>
          </div>
          <div className="font-mono text-slate-400 shrink-0">
            Status:{" "}
            <span className="text-slate-200 capitalize">
              {(isRecording ? "recording" : currentState).replace(/_/g, " ")}
            </span>
          </div>
        </div>
      </div>

      {/* Hidden File Input for Image/Video upload test fallback */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept={isStaticMode ? "image/*" : "video/webm,video/mp4,video/*"}
        className="hidden"
      />

      {/* Camera Control Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mt-3 sm:mt-4">
        {!cameraActive ? (
          <Button
            onClick={handleStartCamera}
            variant="primary"
            size="lg"
            icon={Camera}
            className="w-full font-semibold min-h-[44px]"
          >
            {t("startCamera", "Start Camera")}
          </Button>
        ) : (
          <>
            <Button
              onClick={handleStopCamera}
              variant="danger"
              size="lg"
              icon={CameraOff}
              className="flex-none min-h-[44px]"
            >
              {t("stopCamera", "Stop Camera")}
            </Button>

            {/* Mode-specific primary capture action button */}
            {isStaticMode ? (
              <Button
                onClick={handleCaptureWithDelay}
                disabled={isProcessing || captureCountdown > 0}
                variant="primary"
                size="lg"
                icon={isProcessing ? Loader2 : Camera}
                className="flex-1 font-bold shadow-md shadow-[var(--accent-ring)] min-h-[44px]"
              >
                {captureCountdown > 0
                  ? `Get ready... ${captureCountdown}`
                  : isProcessing
                    ? "Analyzing Frame..."
                    : t("captureSign", "Capture Sign Frame")}
              </Button>
            ) : (
              <Button
                onClick={
                  isRecording ? stopRecordingSequence : startRecordingSequence
                }
                disabled={isProcessing}
                variant={isRecording ? "danger" : "primary"}
                size="lg"
                icon={isProcessing ? Loader2 : isRecording ? Disc : Video}
                className="flex-1 font-bold shadow-md shadow-[var(--accent-ring)] min-h-[44px]"
              >
                {isProcessing
                  ? "Processing Video Sequence..."
                  : isRecording
                    ? `Recording... (${recordingSecondsLeft}s)`
                    : t("record5s", "Record 5s Sequence")}
              </Button>
            )}
          </>
        )}

        {/* Upload Fallback Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          title={
            isStaticMode
              ? "Upload test sign image file"
              : "Upload test video sequence file"
          }
          aria-label={
            isStaticMode
              ? "Upload test sign image file"
              : "Upload test video sequence file"
          }
          className="px-3 sm:px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors min-h-[44px] min-w-[44px]"
        >
          <Upload className="w-4 h-4 text-slate-400" />
          <span className="hidden sm:inline">
            {isStaticMode ? "Upload Image" : "Upload Video"}
          </span>
        </button>
      </div>
    </div>
  );
}
