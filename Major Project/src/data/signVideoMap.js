/**
 * Centralized Indian Sign Language (ISL) Video Registry & Text-to-Video Matcher
 * Maps recognized speech and typed phrases to corresponding demonstration videos in /public/islvideos/
 */

// Helper to generate properly encoded public URL for videos with special characters/spaces
export const getIslVideoUrl = (filename) => `/islvideos/${encodeURI(filename)}`;

/**
 * Registry of all 53 demonstration videos available in /public/islvideos/
 */
export const SIGN_VIDEOS = {
  all_the_best: {
    id: 'all_the_best',
    title: 'All The Best',
    filename: 'all the best.mp4',
    src: getIslVideoUrl('all the best.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "All The Best".',
    phrases: ['all the best', 'best of luck', 'wish you all the best', 'all best']
  },
  are_you_hungry: {
    id: 'are_you_hungry',
    title: 'Are You Hungry?',
    filename: 'Are you hungry.mp4',
    src: getIslVideoUrl('Are you hungry.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Are You Hungry?".',
    phrases: ['are you hungry', 'you hungry', 'hungry', 'are u hungry']
  },
  are_you_busy: {
    id: 'are_you_busy',
    title: 'Are You Busy?',
    filename: 'Are_you_busy.mp4',
    src: getIslVideoUrl('Are_you_busy.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Are You Busy?".',
    phrases: ['are you busy', 'you busy', 'are u busy', 'busy']
  },
  be_careful: {
    id: 'be_careful',
    title: 'Be Careful',
    filename: 'Be-Careful.mp4',
    src: getIslVideoUrl('Be-Careful.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Be Careful".',
    phrases: ['be careful', 'careful', 'stay safe', 'cautious']
  },
  call_me_later: {
    id: 'call_me_later',
    title: 'Call Me Later',
    filename: 'Call me later.mp4',
    src: getIslVideoUrl('Call me later.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Call Me Later".',
    phrases: ['call me later', 'call later', 'ring me later', 'call me afterwards']
  },
  did_you_book_tickets: {
    id: 'did_you_book_tickets',
    title: 'Did You Book Tickets?',
    filename: 'Did_you_book_tickets.mp4',
    src: getIslVideoUrl('Did_you_book_tickets.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Did You Book Tickets?".',
    phrases: ['did you book tickets', 'did you book ticket', 'did u book tickets', 'book tickets', 'ticket booked']
  },
  did_you_finish_homework: {
    id: 'did_you_finish_homework',
    title: 'Did You Finish Homework?',
    filename: 'Did_you_finish_homework.mp4',
    src: getIslVideoUrl('Did_you_finish_homework.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Did You Finish Homework?".',
    phrases: ['did you finish homework', 'did you finish your homework', 'finished homework', 'homework done', 'did u finish homework']
  },
  do_you_go_to_office: {
    id: 'do_you_go_to_office',
    title: 'Do You Go To Office?',
    filename: 'Do_you_go_to_office.mp4',
    src: getIslVideoUrl('Do_you_go_to_office.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Do You Go To Office?".',
    phrases: ['do you go to office', 'go to office', 'going to office', 'do u go to office']
  },
  do_you_watch_tv: {
    id: 'do_you_watch_tv',
    title: 'Do You Watch TV?',
    filename: 'Do_you_watch_TV.mp4',
    src: getIslVideoUrl('Do_you_watch_TV.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Do You Watch TV?".',
    phrases: ['do you watch tv', 'watch tv', 'do you watch television', 'watching tv', 'do u watch tv']
  },
  dont_worry: {
    id: 'dont_worry',
    title: "Don't Worry",
    filename: "Don't worry.mp4",
    src: getIslVideoUrl("Don't worry.mp4"),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Don\'t Worry".',
    phrases: ['dont worry', "don't worry", 'no worry', 'do not worry', 'no worries']
  },
  enjoyable: {
    id: 'enjoyable',
    title: 'Enjoyable',
    filename: 'enjoyable.mp4',
    src: getIslVideoUrl('enjoyable.mp4'),
    category: 'word',
    description: 'Indian Sign Language demonstration for "Enjoyable".',
    phrases: ['enjoyable', 'enjoy', 'fun', 'delightful', 'pleasant']
  },
  flower_is_beautiful: {
    id: 'flower_is_beautiful',
    title: 'Flower Is Beautiful',
    filename: 'Flower is beautiful.mp4',
    src: getIslVideoUrl('Flower is beautiful.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Flower Is Beautiful".',
    phrases: ['flower is beautiful', 'flowers are beautiful', 'beautiful flower', 'the flower is beautiful', 'flower beautiful']
  },
  gain: {
    id: 'gain',
    title: 'Gain',
    filename: 'Gain.mp4',
    src: getIslVideoUrl('Gain.mp4'),
    category: 'word',
    description: 'Indian Sign Language demonstration for "Gain / Profit".',
    phrases: ['gain', 'profit', 'increase', 'benefit']
  },
  go_straight: {
    id: 'go_straight',
    title: 'Go Straight',
    filename: 'Go-straight.mp4',
    src: getIslVideoUrl('Go-straight.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Go Straight".',
    phrases: ['go straight', 'go straight ahead', 'walk straight', 'straight']
  },
  good_afternoon: {
    id: 'good_afternoon',
    title: 'Good Afternoon',
    filename: 'Good-afternoon.mp4',
    src: getIslVideoUrl('Good-afternoon.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Good Afternoon".',
    phrases: ['good afternoon', 'afternoon']
  },
  good_morning: {
    id: 'good_morning',
    title: 'Good Morning',
    filename: 'Good-morning.mp4',
    src: getIslVideoUrl('Good-morning.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Good Morning".',
    phrases: ['good morning', 'morning']
  },
  had_your_lunch: {
    id: 'had_your_lunch',
    title: 'Had Your Lunch?',
    filename: 'Had your lunch.mp4',
    src: getIslVideoUrl('Had your lunch.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Had Your Lunch?".',
    phrases: ['had your lunch', 'did you have lunch', 'have you had lunch', 'had lunch', 'eat lunch']
  },
  happy_journey: {
    id: 'happy_journey',
    title: 'Happy Journey',
    filename: 'Happy_journey.mp4',
    src: getIslVideoUrl('Happy_journey.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Happy Journey".',
    phrases: ['happy journey', 'safe journey', 'have a safe trip', 'bon voyage', 'safe trip']
  },
  hello_what_is_your_name: {
    id: 'hello_what_is_your_name',
    title: 'Hello, What Is Your Name?',
    filename: 'Hello, what is your name.mp4',
    src: getIslVideoUrl('Hello, what is your name.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Hello, What Is Your Name?".',
    phrases: ['hello what is your name', "hello what's your name", 'hi what is your name', 'hello what is ur name']
  },
  help_me_please: {
    id: 'help_me_please',
    title: 'Help Me Please',
    filename: 'Help-me-please.mp4',
    src: getIslVideoUrl('Help-me-please.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Help Me Please".',
    phrases: ['help me please', 'please help me', 'help me', 'help', 'can you help me', 'please help']
  },
  how_are_you: {
    id: 'how_are_you',
    title: 'How Are You?',
    filename: 'How-are-you.mp4',
    src: getIslVideoUrl('How-are-you.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "How Are You?".',
    phrases: ['how are you', 'how are u', 'how r u', 'how are you doing', 'how do you do']
  },
  i_am_a_clerk: {
    id: 'i_am_a_clerk',
    title: 'I Am A Clerk',
    filename: 'I am  a clerk.mp4',
    src: getIslVideoUrl('I am  a clerk.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "I Am A Clerk".',
    phrases: ['i am a clerk', 'im a clerk', 'i am clerk', 'clerk']
  },
  i_am_fine: {
    id: 'i_am_fine',
    title: 'I Am Fine',
    filename: 'I am fine.mp4',
    src: getIslVideoUrl('I am fine.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "I Am Fine".',
    phrases: ['i am fine', 'im fine', 'i am good', 'im good', 'doing fine', 'fine']
  },
  i_dont_understand_anything: {
    id: 'i_dont_understand_anything',
    title: "I Don't Understand Anything",
    filename: 'I don,t understand anything.mp4',
    src: getIslVideoUrl('I don,t understand anything.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "I Don\'t Understand Anything".',
    phrases: ['i dont understand anything', "i don't understand anything", 'i understand nothing', 'i dont understand', 'dont understand']
  },
  i_like_pink_color: {
    id: 'i_like_pink_color',
    title: 'I Like Pink Color',
    filename: 'I like pink color.mp4',
    src: getIslVideoUrl('I like pink color.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "I Like Pink Color".',
    phrases: ['i like pink color', 'i like pink', 'pink color', 'pink is my favorite color']
  },
  i_am_deaf: {
    id: 'i_am_deaf',
    title: 'I Am Deaf',
    filename: 'I-am-deaf.mp4',
    src: getIslVideoUrl('I-am-deaf.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "I Am Deaf".',
    phrases: ['i am deaf', 'im deaf', 'deaf person', 'deaf']
  },
  i_am_bored_doing_nothing: {
    id: 'i_am_bored_doing_nothing',
    title: 'I Am Bored Doing Nothing',
    filename: 'I_am_bore_doing_nothing.mp4',
    src: getIslVideoUrl('I_am_bore_doing_nothing.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "I Am Bored Doing Nothing".',
    phrases: ['i am bored doing nothing', 'i am bore doing nothing', 'bored doing nothing', 'im bored doing nothing', 'feeling bored', 'i am bored']
  },
  i_am_thinking: {
    id: 'i_am_thinking',
    title: 'I Am Thinking',
    filename: 'I_am_thinking.mp4',
    src: getIslVideoUrl('I_am_thinking.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "I Am Thinking".',
    phrases: ['i am thinking', 'im thinking', 'thinking', 'let me think', 'think']
  },
  i_go_to_a_theatre: {
    id: 'i_go_to_a_theatre',
    title: 'I Go To A Theatre',
    filename: 'I_go_to_a_theatre.mp4',
    src: getIslVideoUrl('I_go_to_a_theatre.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "I Go To A Theatre".',
    phrases: ['i go to a theatre', 'i go to theatre', 'go to theatre', 'going to the theatre', 'theatre', 'theater']
  },
  i_live_in_nagpur: {
    id: 'i_live_in_nagpur',
    title: 'I Live In Nagpur',
    filename: 'I_live_in_nagpur.mp4',
    src: getIslVideoUrl('I_live_in_nagpur.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "I Live In Nagpur".',
    phrases: ['i live in nagpur', 'im living in nagpur', 'stay in nagpur', 'nagpur']
  },
  i_love_to_shop: {
    id: 'i_love_to_shop',
    title: 'I Love To Shop',
    filename: 'I_love_to_shop.mp4',
    src: getIslVideoUrl('I_love_to_shop.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "I Love To Shop".',
    phrases: ['i love to shop', 'i love shopping', 'love shopping', 'shopping']
  },
  lets_go_for_lunch: {
    id: 'lets_go_for_lunch',
    title: "Let's Go For Lunch",
    filename: "Let's go for lunch.mp4",
    src: getIslVideoUrl("Let's go for lunch.mp4"),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Let\'s Go For Lunch".',
    phrases: ['lets go for lunch', "let's go for lunch", 'go for lunch', 'let us go for lunch', 'lunch time']
  },
  my_mother_is_a_homemaker: {
    id: 'my_mother_is_a_homemaker',
    title: 'My Mother Is A Homemaker',
    filename: 'My_mother_is_a_homemaker.mp4',
    src: getIslVideoUrl('My_mother_is_a_homemaker.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "My Mother Is A Homemaker".',
    phrases: ['my mother is a homemaker', 'my mother is homemaker', 'my mom is a homemaker', 'mother is a homemaker', 'homemaker']
  },
  nice_to_meet_you: {
    id: 'nice_to_meet_you',
    title: 'Nice To Meet You',
    filename: 'Nice_to_meet_you.mp4',
    src: getIslVideoUrl('Nice_to_meet_you.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Nice To Meet You".',
    phrases: ['nice to meet you', 'pleased to meet you', 'glad to meet you', 'good to meet you']
  },
  no_smoking_please: {
    id: 'no_smoking_please',
    title: 'No Smoking Please',
    filename: 'no smoking please.mp4',
    src: getIslVideoUrl('no smoking please.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "No Smoking Please".',
    phrases: ['no smoking please', 'no smoking', 'please do not smoke', 'dont smoke']
  },
  open_the_door: {
    id: 'open_the_door',
    title: 'Open The Door',
    filename: 'Open_the_door.mp4',
    src: getIslVideoUrl('Open_the_door.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Open The Door".',
    phrases: ['open the door', 'open door', 'please open the door']
  },
  please_clean_the_room: {
    id: 'please_clean_the_room',
    title: 'Please Clean The Room',
    filename: 'Please clean the room.mp4',
    src: getIslVideoUrl('Please clean the room.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Please Clean The Room".',
    phrases: ['please clean the room', 'clean the room', 'clean room', 'clean your room']
  },
  please_wait_for_some_time: {
    id: 'please_wait_for_some_time',
    title: 'Please Wait For Some Time',
    filename: 'Please wait for some time.mp4',
    src: getIslVideoUrl('Please wait for some time.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Please Wait For Some Time".',
    phrases: ['please wait for some time', 'wait for some time', 'please wait', 'wait a minute', 'wait please', 'wait']
  },
  see_you_later: {
    id: 'see_you_later',
    title: 'See You Later',
    filename: 'See you later.mp4',
    src: getIslVideoUrl('See you later.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "See You Later".',
    phrases: ['see you later', 'see you soon', 'see ya later', 'see you', 'bye see you later']
  },
  shall_i_help_you: {
    id: 'shall_i_help_you',
    title: 'Shall I Help You?',
    filename: 'shall i help you.mp4',
    src: getIslVideoUrl('shall i help you.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Shall I Help You?".',
    phrases: ['shall i help you', 'may i help you', 'can i help you', 'let me help you']
  },
  sit_down: {
    id: 'sit_down',
    title: 'Sit Down',
    filename: 'sit down.mp4',
    src: getIslVideoUrl('sit down.mp4'),
    category: 'word',
    description: 'Indian Sign Language demonstration for "Sit Down".',
    phrases: ['sit down', 'sit', 'please sit down', 'please sit', 'take a seat']
  },
  stand_up: {
    id: 'stand_up',
    title: 'Stand Up',
    filename: 'Stand_up.mp4',
    src: getIslVideoUrl('Stand_up.mp4'),
    category: 'word',
    description: 'Indian Sign Language demonstration for "Stand Up".',
    phrases: ['stand up', 'stand', 'please stand up', 'please stand']
  },
  take_care: {
    id: 'take_care',
    title: 'Take Care',
    filename: 'Take_care.mp4',
    src: getIslVideoUrl('Take_care.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "Take Care".',
    phrases: ['take care', 'take good care', 'take care of yourself']
  },
  what_is_todays_date: {
    id: 'what_is_todays_date',
    title: "What Is Today's Date?",
    filename: "What is today's date.mp4",
    src: getIslVideoUrl("What is today's date.mp4"),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "What Is Today\'s Date?".',
    phrases: ['what is todays date', "what is today's date", 'what is the date today', 'todays date', 'today date']
  },
  what_is_your_age: {
    id: 'what_is_your_age',
    title: 'What Is Your Age?',
    filename: 'What is your age.mp4',
    src: getIslVideoUrl('What is your age.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "What Is Your Age?".',
    phrases: ['what is your age', 'what is ur age', 'how old are you', 'your age']
  },
  what_is_your_mobile_number: {
    id: 'what_is_your_mobile_number',
    title: 'What Is Your Mobile Number?',
    filename: 'what is your mobile number.mp4',
    src: getIslVideoUrl('what is your mobile number.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "What Is Your Mobile Number?".',
    phrases: ['what is your mobile number', 'what is your phone number', 'mobile number', 'phone number', 'whats your mobile number']
  },
  what_is_your_name: {
    id: 'what_is_your_name',
    title: 'What Is Your Name?',
    filename: 'What is your name.mp4',
    src: getIslVideoUrl('What is your name.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "What Is Your Name?".',
    phrases: ['what is your name', 'whats your name', 'what is ur name', 'your name']
  },
  when_we_will_go: {
    id: 'when_we_will_go',
    title: 'When We Will Go?',
    filename: 'when we will go.mp4',
    src: getIslVideoUrl('when we will go.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "When We Will Go?".',
    phrases: ['when we will go', 'when will we go', 'when are we going']
  },
  where_do_you_stay: {
    id: 'where_do_you_stay',
    title: 'Where Do You Stay?',
    filename: 'Where do you stay.mp4',
    src: getIslVideoUrl('Where do you stay.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Where Do You Stay?".',
    phrases: ['where do you stay', 'where do you live', 'where are you staying', 'where do u stay']
  },
  where_is_the_police_station: {
    id: 'where_is_the_police_station',
    title: 'Where Is The Police Station?',
    filename: 'where is the police_station.mp4',
    src: getIslVideoUrl('where is the police_station.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Where Is The Police Station?".',
    phrases: ['where is the police station', 'where is police station', 'police station']
  },
  where_is_the_bathroom: {
    id: 'where_is_the_bathroom',
    title: 'Where Is The Bathroom?',
    filename: 'where_is_the_bathroom.mp4',
    src: getIslVideoUrl('where_is_the_bathroom.mp4'),
    category: 'sentence',
    description: 'Indian Sign Language demonstration for "Where Is The Bathroom?".',
    phrases: ['where is the bathroom', 'where is the washroom', 'where is the toilet', 'where is bathroom', 'bathroom', 'washroom', 'toilet']
  },
  you_are_wrong: {
    id: 'you_are_wrong',
    title: 'You Are Wrong',
    filename: 'You_are_wrong.mp4',
    src: getIslVideoUrl('You_are_wrong.mp4'),
    category: 'phrase',
    description: 'Indian Sign Language demonstration for "You Are Wrong".',
    phrases: ['you are wrong', 'youre wrong', 'you are incorrect', 'wrong']
  }
};

/**
 * Multi-lingual mapping of spoken phrases (Hindi, Kannada, Telugu, Marathi, Tamil, and English)
 * to canonical Sign Video IDs.
 */
export const MULTILINGUAL_ALIASES = {
  // English Contractions & Variants
  'im hungry': 'are_you_hungry',
  'are u hungry': 'are_you_hungry',
  'are u busy': 'are_you_busy',
  "don't worry": 'dont_worry',
  'dont worry': 'dont_worry',
  'no worry': 'dont_worry',
  'no worries': 'dont_worry',
  'please help': 'help_me_please',
  'please help me': 'help_me_please',
  'help me': 'help_me_please',
  'help': 'help_me_please',
  'can you help me': 'help_me_please',
  "what's your name": 'what_is_your_name',
  'whats your name': 'what_is_your_name',
  'what is ur name': 'what_is_your_name',
  'what is your age': 'what_is_your_age',
  'how old are you': 'what_is_your_age',
  'im fine': 'i_am_fine',
  'i am good': 'i_am_fine',
  'im deaf': 'i_am_deaf',
  'go straight ahead': 'go_straight',
  'straight': 'go_straight',
  'sit': 'sit_down',
  'stand': 'stand_up',
  'think': 'i_am_thinking',
  'thinking': 'i_am_thinking',
  'wrong': 'you_are_wrong',

  // Hindi (hi)
  'शुभकामनाएं': 'all_the_best',
  'शुभकामनाएँ': 'all_the_best',
  'क्या आपको भूख लगी है': 'are_you_hungry',
  'भूख लगी है': 'are_you_hungry',
  'क्या आप व्यस्त हैं': 'are_you_busy',
  'व्यस्त हैं': 'are_you_busy',
  'सावधान रहें': 'be_careful',
  'सावधान रहो': 'be_careful',
  'सतर्क रहें': 'be_careful',
  'मुझे बाद में कॉल करें': 'call_me_later',
  'बाद में कॉल करना': 'call_me_later',
  'क्या आपने टिकट बुक किया': 'did_you_book_tickets',
  'टिकट बुक किया': 'did_you_book_tickets',
  'क्या आपने गृहकार्य पूरा किया': 'did_you_finish_homework',
  'होमवर्क पूरा किया': 'did_you_finish_homework',
  'क्या आप ऑफिस जाते हैं': 'do_you_go_to_office',
  'ऑफिस जाते हैं': 'do_you_go_to_office',
  'क्या आप टीवी देखते हैं': 'do_you_watch_tv',
  'टीवी देखते हैं': 'do_you_watch_tv',
  'चिंता मत करो': 'dont_worry',
  'चिंता न करें': 'dont_worry',
  'फिक्र मत करो': 'dont_worry',
  'आनंददायक': 'enjoyable',
  'मज़ेदार': 'enjoyable',
  'फूल सुंदर है': 'flower_is_beautiful',
  'लाभ': 'gain',
  'फायदा': 'gain',
  'सीधे जाओ': 'go_straight',
  'सीधा जाओ': 'go_straight',
  'शुभ दोपहर': 'good_afternoon',
  'सुप्रभात': 'good_morning',
  'शुभ प्रभात': 'good_morning',
  'क्या आपने दोपहर का भोजन किया': 'had_your_lunch',
  'लंच कर लिया': 'had_your_lunch',
  'शुभ यात्रा': 'happy_journey',
  'आपकी यात्रा मंगलमय हो': 'happy_journey',
  'नमस्ते आपका नाम क्या है': 'hello_what_is_your_name',
  'कृपया मेरी मदद करें': 'help_me_please',
  'मेरी मदद करें': 'help_me_please',
  'आप कैसे हैं': 'how_are_you',
  'तुम कैसे हो': 'how_are_you',
  'मैं एक क्लर्क हूँ': 'i_am_a_clerk',
  'मैं ठीक हूँ': 'i_am_fine',
  'मुझे कुछ समझ नहीं आया': 'i_dont_understand_anything',
  'मुझे गुलाबी रंग पसंद है': 'i_like_pink_color',
  'मैं बधिर हूँ': 'i_am_deaf',
  'मैं सोच रहा हूँ': 'i_am_thinking',
  'सोच रहा हूँ': 'i_am_thinking',
  'मैं थिएटर जाता हूँ': 'i_go_to_a_theatre',
  'मैं नागपुर में रहता हूँ': 'i_live_in_nagpur',
  'मुझे खरीदारी करना बहुत पसंद है': 'i_love_to_shop',
  'चलो लंच करने चलते हैं': 'lets_go_for_lunch',
  'मेरी माँ एक गृहिणी हैं': 'my_mother_is_a_homemaker',
  'आपसे मिलकर अच्छा लगा': 'nice_to_meet_you',
  'कृपया धूम्रपान न करें': 'no_smoking_please',
  'दरवाजा खोलो': 'open_the_door',
  'कृपया कमरा साफ करें': 'please_clean_the_room',
  'कृपया कुछ देर प्रतीक्षा करें': 'please_wait_for_some_time',
  'कृपया प्रतीक्षा करें': 'please_wait_for_some_time',
  'बाद में मिलते हैं': 'see_you_later',
  'फिर मिलेंगे': 'see_you_later',
  'क्या मैं आपकी मदद करूँ': 'shall_i_help_you',
  'बैठ जाओ': 'sit_down',
  'बैठिए': 'sit_down',
  'खड़े हो जाओ': 'stand_up',
  'अपना ख्याल रखना': 'take_care',
  'आज की तारीख क्या है': 'what_is_todays_date',
  'आपकी उम्र क्या है': 'what_is_your_age',
  'आपका मोबाइल नंबर क्या है': 'what_is_your_mobile_number',
  'आपका नाम क्या है': 'what_is_your_name',
  'हम कब जाएंगे': 'when_we_will_go',
  'आप कहाँ रहते हैं': 'where_do_you_stay',
  'पुलिस स्टेशन कहाँ है': 'where_is_the_police_station',
  'शौचालय कहाँ है': 'where_is_the_bathroom',
  'बाथरूम कहाँ है': 'where_is_the_bathroom',
  'आप गलत हैं': 'you_are_wrong',

  // Kannada (kn)
  'ಶುಭಾಶಯಗಳು': 'all_the_best',
  'ನಿಮಗೆ ಹಸಿವಾಗಿದೆಯೇ': 'are_you_hungry',
  'ನೀವು ಕಾರ್ಯನಿರತರಾಗಿದ್ದೀರಾ': 'are_you_busy',
  'ಜಾಗರೂಕರಾಗಿರಿ': 'be_careful',
  'ನಂತರ ನನಗೆ ಕರೆ ಮಾಡಿ': 'call_me_later',
  'ನೀವು ಟಿಕೆಟ್ ಕಾಯ್ದಿರಿಸಿದ್ದೀರಾ': 'did_you_book_tickets',
  'ನೀವು ಮನೆಕೆಲಸ ಮುಗಿಸಿದ್ದೀರಾ': 'did_you_finish_homework',
  'ನೀವು ಕಚೇರಿಗೆ ಹೋಗುತ್ತೀರಾ': 'do_you_go_to_office',
  'ನೀವು ಟಿವಿ ನೋಡುತ್ತೀರಾ': 'do_you_watch_tv',
  'ಚಿಂತಿಸಬೇಡಿ': 'dont_worry',
  'ಚಿಂತೆ ಮಾಡಬೇಡಿ': 'dont_worry',
  'ಆನಂದದಾಯಕ': 'enjoyable',
  'ಹೂವು ಸುಂದರವಾಗಿದೆ': 'flower_is_beautiful',
  'ಲಾಭ': 'gain',
  'ನೇರವಾಗಿ ಹೋಗಿ': 'go_straight',
  'ಶುಭ ಮಧ್ಯಾಹ್ನ': 'good_afternoon',
  'ಶುಭೋದಯ': 'good_morning',
  'ಊಟ ಆಯ್ತಾ': 'had_your_lunch',
  'ಶುಭ ಪ್ರಯಾಣ': 'happy_journey',
  'ನಮಸ್ಕಾರ ನಿಮ್ಮ ಹೆಸರೇನು': 'hello_what_is_your_name',
  'ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ': 'help_me_please',
  'ನನಗೆ ಸಹಾಯ ಮಾಡಿ': 'help_me_please',
  'ಹೇಗಿದ್ದೀರಾ': 'how_are_you',
  'ನೀವು ಹೇಗಿದ್ದೀರಿ': 'how_are_you',
  'ನಾನು ಗುಮಾಸ್ತ': 'i_am_a_clerk',
  'ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ': 'i_am_fine',
  'ನನಗೆ ಏನೂ ಅರ್ಥವಾಗುತ್ತಿಲ್ಲ': 'i_dont_understand_anything',
  'ನನಗೆ ಗುಲಾಬಿ ಬಣ್ಣ ಇಷ್ಟ': 'i_like_pink_color',
  'ನಾನು ಕಿವುಡ': 'i_am_deaf',
  'ನಾನು ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ': 'i_am_thinking',
  'ನಾನು ಚಿತ್ರಮಂದಿರಕ್ಕೆ ಹೋಗುತ್ತೇನೆ': 'i_go_to_a_theatre',
  'ನಾನು ನಾಗಪುರದಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದೇನೆ': 'i_live_in_nagpur',
  'ನನಗೆ ಶಾಪಿಂಗ್ ಮಾಡುವುದು ಇಷ್ಟ': 'i_love_to_shop',
  'ಊಟಕ್ಕೆ ಹೋಗೋಣ': 'lets_go_for_lunch',
  'ನನ್ನ ತಾಯಿ ಗೃಹಿಣಿ': 'my_mother_is_a_homemaker',
  'ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿದ್ದು ಸಂತೋಷವಾಯಿತು': 'nice_to_meet_you',
  'ದಯವಿಟ್ಟು ಧೂಮಪಾನ ಮಾಡಬೇಡಿ': 'no_smoking_please',
  'ಬಾಗಿಲು ತೆರೆಯಿರಿ': 'open_the_door',
  'ದಯವಿಟ್ಟು ಕೊಠಡಿಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ': 'please_clean_the_room',
  'ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯ ಕಾಯಿರಿ': 'please_wait_for_some_time',
  'ಮತ್ತೆ ಸಿಗೋಣ': 'see_you_later',
  'ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲೇ': 'shall_i_help_you',
  'ಕುಳಿತುಕೊಳ್ಳಿ': 'sit_down',
  'ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ': 'sit_down',
  'ಎದ್ದು ನಿಲ್ಲಿ': 'stand_up',
  'ಕಾಳಜಿ ವಹಿಸಿ': 'take_care',
  'ಇಂದಿನ ದಿನಾಂಕ ಯಾವುದು': 'what_is_todays_date',
  'ನಿಮ್ಮ ವಯಸ್ಸು ಎಷ್ಟು': 'what_is_your_age',
  'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಯಾವುದು': 'what_is_your_mobile_number',
  'ನಿಮ್ಮ ಹೆಸರೇನು': 'what_is_your_name',
  'ನಿನ್ನ ಹೆಸರೇನು': 'what_is_your_name',
  'ನಾವು ಯಾವಾಗ ಹೋಗುತ್ತೇವೆ': 'when_we_will_go',
  'ನೀವು ಎಲ್ಲಿ ವಾಸಿಸುತ್ತೀರಿ': 'where_do_you_stay',
  'ಪೊಲೀಸ್ ಠಾಣೆ ಎಲ್ಲಿದೆ': 'where_is_the_police_station',
  'ಸ್ನಾನಗೃಹ ಎಲ್ಲಿದೆ': 'where_is_the_bathroom',
  'ಶೌಚಾಲಯ ಎಲ್ಲಿದೆ': 'where_is_the_bathroom',
  'ನೀವು ತಪ್ಪು': 'you_are_wrong',

  // Marathi (mr)
  'शुभेच्छा': 'all_the_best',
  'तुम्हाला भूक लागली आहे का': 'are_you_hungry',
  'तुम्ही व्यस्त आहात का': 'are_you_busy',
  'काळजी घ्या': 'be_careful',
  'मला नंतर फोन करा': 'call_me_later',
  'तुम्ही तिकीट बुक केले का': 'did_you_book_tickets',
  'तुम्ही गृहपाठ पूर्ण केला का': 'did_you_finish_homework',
  'तुम्ही ऑफिसला जाता का': 'do_you_go_to_office',
  'तुम्ही टीव्ही पाहता का': 'do_you_watch_tv',
  'काळजी करू नका': 'dont_worry',
  'चिंता करू नका': 'dont_worry',
  'आनंददायी': 'enjoyable',
  'फूल सुंदर आहे': 'flower_is_beautiful',
  'फायदा': 'gain',
  'सरळ जा': 'go_straight',
  'शुभ दुपार': 'good_afternoon',
  'शुभ सकाळ': 'good_morning',
  'शुभ प्रभात': 'good_morning',
  'जेवलात का': 'had_your_lunch',
  'शुभ प्रवास': 'happy_journey',
  'नमस्कार तुमचे नाव काय आहे': 'hello_what_is_your_name',
  'कृपया मला मदत करा': 'help_me_please',
  'मला मदत करा': 'help_me_please',
  'कसे आहात': 'how_are_you',
  'तुम्ही कसे आहात': 'how_are_you',
  'मी लिपिक आहे': 'i_am_a_clerk',
  'मी ठीक आहे': 'i_am_fine',
  'मला काही समजत नाही': 'i_dont_understand_anything',
  'मला गुलाबी रंग आवडतो': 'i_like_pink_color',
  'मी बहिरा आहे': 'i_am_deaf',
  'मी विचार करत आहे': 'i_am_thinking',
  'मी चित्रपटगृहात जातो': 'i_go_to_a_theatre',
  'मी नागपुरात राहतो': 'i_live_in_nagpur',
  'मला खरेदी करायला आवडते': 'i_love_to_shop',
  'चला जेवायला जाऊया': 'lets_go_for_lunch',
  'माझी आई गृहिणी आहे': 'my_mother_is_a_homemaker',
  'तुम्हाला भेटून आनंद झाला': 'nice_to_meet_you',
  'कृपया धूम्रपान करू नका': 'no_smoking_please',
  'दार उघडा': 'open_the_door',
  'कृपया खोली स्वच्छ करा': 'please_clean_the_room',
  'कृपया थोडा वेळ थांबा': 'please_wait_for_some_time',
  'नंतर भेटू': 'see_you_later',
  'मी तुम्हाला मदत करू का': 'shall_i_help_you',
  'खाली बसा': 'sit_down',
  'बसा': 'sit_down',
  'उभे राहा': 'stand_up',
  'आजची तारीख काय आहे': 'what_is_todays_date',
  'तुमचे वय किती आहे': 'what_is_your_age',
  'तुमचा मोबाईल नंबर काय आहे': 'what_is_your_mobile_number',
  'तुमचे नाव काय आहे': 'what_is_your_name',
  'तुझे नाव काय आहे': 'what_is_your_name',
  'आपण कधी जाणार': 'when_we_will_go',
  'तुम्ही कुठे राहता': 'where_do_you_stay',
  'पोलीस स्टेशन कुठे आहे': 'where_is_the_police_station',
  'शौचालय कुठे आहे': 'where_is_the_bathroom',
  'बाथरूम कुठे आहे': 'where_is_the_bathroom',
  'तुम्ही चुकीचे आहात': 'you_are_wrong',

  // Tamil (ta)
  'வாழ்த்துகள்': 'all_the_best',
  'உங்களுக்கு பசிக்கிறதா': 'are_you_hungry',
  'நீங்கள் பிஸியாக இருக்கிறீர்களா': 'are_you_busy',
  'கவனமாக இருங்கள்': 'be_careful',
  'பிறகு என்னை அழைக்கவும்': 'call_me_later',
  'நீங்கள் டிக்கெட் முன்பதிவு செய்தீர்களா': 'did_you_book_tickets',
  'நீங்கள் வீட்டுப்பாடம் முடித்துவிட்டீர்களா': 'did_you_finish_homework',
  'நீங்கள் அலுவலகத்திற்கு செல்கிறீர்களா': 'do_you_go_to_office',
  'நீங்கள் டிவி பார்க்கிறீர்களா': 'do_you_watch_tv',
  'கவலைப்படாதீர்கள்': 'dont_worry',
  'மகிழ்ச்சிகரமான': 'enjoyable',
  'மலர் அழகாக இருக்கிறது': 'flower_is_beautiful',
  'லாபம்': 'gain',
  'நேராக செல்லுங்கள்': 'go_straight',
  'மதிய வணக்கம்': 'good_afternoon',
  'காலை வணக்கம்': 'good_morning',
  'மதிய உணவு சாப்பிட்டீர்களா': 'had_your_lunch',
  'இனிய பயணம்': 'happy_journey',
  'வணக்கம் உங்கள் பெயர் என்ன': 'hello_what_is_your_name',
  'தயவுசெய்து எனக்கு உதவுங்கள்': 'help_me_please',
  'எப்படி இருக்கிறீர்கள்': 'how_are_you',
  'நான் ஒரு எழுத்தர்': 'i_am_a_clerk',
  'நான் நன்றாக இருக்கிறேன்': 'i_am_fine',
  'எனக்கு எதுவும் புரியவில்லை': 'i_dont_understand_anything',
  'எனக்கு இளஞ்சிவப்பு நிறம் பிடிக்கும்': 'i_like_pink_color',
  'நான் காது கேளாதவன்': 'i_am_deaf',
  'நான் யோசித்துக்கொண்டிருக்கிறேன்': 'i_am_thinking',
  'நான் திரையரங்கிற்கு செல்கிறேன்': 'i_go_to_a_theatre',
  'நான் நாக்பூரில் வசிக்கிறேன்': 'i_live_in_nagpur',
  'எனக்கு ஷாப்பிங் செய்வது பிடிக்கும்': 'i_love_to_shop',
  'மதிய உணவுக்கு செல்லலாம்': 'lets_go_for_lunch',
  'என் அம்மா ஒரு இல்லத்தரசி': 'my_mother_is_a_homemaker',
  'உங்களை சந்தித்ததில் மகிழ்ச்சி': 'nice_to_meet_you',
  'தயவுசெய்து புகைபிடிக்காதீர்கள்': 'no_smoking_please',
  'கதவைத் திறங்கள்': 'open_the_door',
  'தயவுசெய்து அறையை சுத்தம் செய்யுங்கள்': 'please_clean_the_room',
  'தயவுசெய்து சிறிது நேரம் காத்திருங்கள்': 'please_wait_for_some_time',
  'பிறகு சந்திப்போம்': 'see_you_later',
  'நான் உங்களுக்கு உதவட்டுமா': 'shall_i_help_you',
  'உட்காருங்கள்': 'sit_down',
  'எழுந்து நில்லுங்கள்': 'stand_up',
  'பார்த்துக்கொள்ளுங்கள்': 'take_care',
  'இன்றைய தேதி என்ன': 'what_is_todays_date',
  'உங்கள் வயது என்ன': 'what_is_your_age',
  'உங்கள் மொபைல் எண் என்ன': 'what_is_your_mobile_number',
  'உங்கள் பெயர் என்ன': 'what_is_your_name',
  'நாம் எப்போது செல்வோம்': 'when_we_will_go',
  'நீங்கள் எங்கே வசிக்கிறீர்கள்': 'where_do_you_stay',
  'காவல் நிலையம் எங்கே இருக்கிறது': 'where_is_the_police_station',
  'கழிவறை எங்கே இருக்கிறது': 'where_is_the_bathroom',
  'தவறு': 'you_are_wrong',

  // Telugu (te)
  'శుభాకాంక్షలు': 'all_the_best',
  'మీకు ఆకలిగా ఉందా': 'are_you_hungry',
  'మీరు బిజీగా ఉన్నారా': 'are_you_busy',
  'జాగ్రత్తగా ఉండండి': 'be_careful',
  'తరువాత నాకు కాల్ చేయండి': 'call_me_later',
  'మీరు టిక్కెట్లు బుక్ చేశారా': 'did_you_book_tickets',
  'మీరు హోంవర్క్ పూర్తి చేశారా': 'did_you_finish_homework',
  'మీరు ఆఫీసుకు వెళ్తున్నారా': 'do_you_go_to_office',
  'మీరు టీవీ చూస్తారా': 'do_you_watch_tv',
  'చింతించకండి': 'dont_worry',
  'భయపడకండి': 'dont_worry',
  'ఆనందించదగినది': 'enjoyable',
  'పువ్వు అందంగా ఉంది': 'flower_is_beautiful',
  'లాభం': 'gain',
  'నేరుగా వెళ్ళండి': 'go_straight',
  'శుభ మధ్యాహ్నం': 'good_afternoon',
  'శుభోదయం': 'good_morning',
  'లంచ్ చేశారా': 'had_your_lunch',
  'భోజనం చేశారా': 'had_your_lunch',
  'శుభ ప్రయాణం': 'happy_journey',
  'నమస్కారం మీ పేరు ఏమిటి': 'hello_what_is_your_name',
  'దయచేసి నాకు సహాయం చేయండి': 'help_me_please',
  'నాకు సహాయం చేయండి': 'help_me_please',
  'ఎలా ఉన్నారు': 'how_are_you',
  'మీరు ఎలా ఉన్నారు': 'how_are_you',
  'నేను క్లర్కును': 'i_am_a_clerk',
  'నేను బాగున్నాను': 'i_am_fine',
  'నాకు ఏమీ అర్థం కావడం లేదు': 'i_dont_understand_anything',
  'నాకు గులాబీ రంగు ఇష్టం': 'i_like_pink_color',
  'నేను బధిరుడను': 'i_am_deaf',
  'నేను ఆలోచిస్తున్నాను': 'i_am_thinking',
  'నేను థియేటర్‌కి వెళ్తాను': 'i_go_to_a_theatre',
  'నేను నాగ్‌పూర్‌లో నివసిస్తున్నాను': 'i_live_in_nagpur',
  'నాకు షాపింగ్ చేయడం ఇష్టం': 'i_love_to_shop',
  'లంచ్ కి వెళ్దాం': 'lets_go_for_lunch',
  'మా అమ్మ గృహిణి': 'my_mother_is_a_homemaker',
  'మిమ్మల్ని కలవడం సంతోషంగా ఉంది': 'nice_to_meet_you',
  'దయచేసి పొగ త్రాగవద్దు': 'no_smoking_please',
  'తలుపు తెరవండి': 'open_the_door',
  'దయచేసి గదిని శుభ్రం చేయండి': 'please_clean_the_room',
  'దయచేసి కొంత సమయం వేచి ఉండండి': 'please_wait_for_some_time',
  'మళ్ళీ కలుద్దాం': 'see_you_later',
  'నేను మీకు సహాయం చేయవచ్చా': 'shall_i_help_you',
  'కూర్చోండి': 'sit_down',
  'నిలబడండి': 'stand_up',
  'జాగ్రత్తగా చూసుకోండి': 'take_care',
  'ఈ రోజు తేదీ ఏమిటి': 'what_is_todays_date',
  'మీ వయస్సు ఎంత': 'what_is_your_age',
  'మీ మొబైల్ నంబర్ ఏమిటి': 'what_is_your_mobile_number',
  'మీ పేరు ఏమిటి': 'what_is_your_name',
  'మనం ఎప్పుడు వెళ్తాము': 'when_we_will_go',
  'మీరు ఎక్కడ ఉంటున్నారు': 'where_do_you_stay',
  'పోలీస్ స్టేషన్ ఎక్కడ ఉంది': 'where_is_the_police_station',
  'బాత్‌రూమ్ ఎక్కడ ఉంది': 'where_is_the_bathroom',
  'మీరు తప్పు': 'you_are_wrong'
};

/**
 * Normalizes speech or typed text:
 * - Converts to lowercase
 * - Normalizes quotes, apostrophes, and contractions
 * - Replaces underscores and punctuation with spaces
 * - Trims and removes extra spaces
 */
export const normalizeSpeech = (text) => {
  if (!text || typeof text !== 'string') return '';
  let str = text
    .toLowerCase()
    .replace(/[\u2018\u2019\u2032`ʼ]/g, "'")
    .replace(/[\u201C\u201D"«»]/g, ' ')
    .replace(/_/g, ' ')
    .replace(/\bi[']?m\b/g, 'i am')
    .replace(/\bdon[']?t\b/g, 'dont')
    .replace(/\bwhat[']?s\b/g, 'what is')
    .replace(/\bwhat[']?re\b/g, 'what are')
    .replace(/\bhow[']?re\b/g, 'how are')
    .replace(/\bhow[']?s\b/g, 'how is')
    .replace(/\bwhere[']?s\b/g, 'where is')
    .replace(/\byou[']?re\b/g, 'you are')
    .replace(/\bpls\b/g, 'please')
    .replace(/\bur\b/g, 'your')
    .replace(/\bu\b/g, 'you')
    .replace(/\br\b/g, 'are');

  // Strip all Unicode punctuation (English, Devanagari danda, double danda, symbols)
  str = str.replace(/[\p{P}\p{S}]/gu, ' ');

  return str.replace(/\s+/g, ' ').trim();
};

/**
 * Priority 1 & 2: Match an entire phrase or single sentence
 */
export const matchSinglePhrase = (phrase) => {
  if (!phrase) return null;
  const rawClean = phrase.trim();
  const normalized = normalizeSpeech(rawClean);
  if (!normalized) return null;

  // 1. Direct search in SIGN_VIDEOS phrase lists
  for (const video of Object.values(SIGN_VIDEOS)) {
    if (video.phrases.some((p) => normalizeSpeech(p) === normalized)) {
      return {
        ...video,
        matchType: 'exact',
        matchedPhrase: phrase
      };
    }
  }

  // 2. Direct search in MULTILINGUAL_ALIASES
  const aliasTargetId = MULTILINGUAL_ALIASES[normalized] || MULTILINGUAL_ALIASES[rawClean] || MULTILINGUAL_ALIASES[rawClean.toLowerCase()];
  if (aliasTargetId && SIGN_VIDEOS[aliasTargetId]) {
    return {
      ...SIGN_VIDEOS[aliasTargetId],
      matchType: 'normalized',
      matchedPhrase: phrase
    };
  }

  return null;
};

/**
 * Priority 3: Word-by-word sequential breakdown for multi-word phrases/sentences
 * Breaks an input text into sequential constituent sign videos where available.
 */
export const matchSequentialWords = (text) => {
  if (!text) return null;
  const normalized = normalizeSpeech(text);
  if (!normalized) return null;

  // Words/tokens
  const words = normalized.split(/\s+/).filter(Boolean);
  if (words.length < 2) return null; // Single words handled by matchSinglePhrase

  // List of all phrase definitions sorted longest-first for greedy matching
  const candidateSigns = [];
  for (const video of Object.values(SIGN_VIDEOS)) {
    for (const phrase of video.phrases) {
      const normPhrase = normalizeSpeech(phrase);
      const tokenCount = normPhrase.split(/\s+/).length;
      candidateSigns.push({
        phrase: normPhrase,
        tokenCount,
        video
      });
    }
  }
  // Sort candidate phrases by word length descending for greedy match
  candidateSigns.sort((a, b) => b.tokenCount - a.tokenCount);

  const matchedSequence = [];
  let i = 0;

  while (i < words.length) {
    let matched = null;

    // Try matching n-gram from current position down to 1 word
    for (let len = Math.min(6, words.length - i); len >= 1; len--) {
      const slice = words.slice(i, i + len).join(' ');
      const candidate = candidateSigns.find((c) => c.phrase === slice);

      if (candidate) {
        matched = {
          ...candidate.video,
          matchedSubphrase: slice,
          stepIndex: matchedSequence.length + 1
        };
        i += len;
        break;
      }
    }

    if (matched) {
      // Avoid duplicate consecutive identical videos
      const last = matchedSequence[matchedSequence.length - 1];
      if (!last || last.id !== matched.id) {
        matchedSequence.push(matched);
      }
    } else {
      // Skip unknown word / connector like "and", "the", "to"
      i++;
    }
  }

  // Only return sequential playback if at least 2 distinct sign videos were identified
  if (matchedSequence.length >= 2) {
    return {
      isSequential: true,
      matchType: 'sequential',
      sequence: matchedSequence,
      totalSigns: matchedSequence.length,
      originalText: text
    };
  }

  return null;
};

/**
 * Master Text-to-Sign Video Matcher implementing the 4-tier hierarchy:
 * 1. Exact sentence match
 * 2. Normalized sentence match
 * 3. Word-by-word sequential playback using available word videos
 * 4. Null (Sign video not available)
 */
export const findMatchingIslVideo = (rawText) => {
  if (!rawText || typeof rawText !== 'string') return null;

  const trimmed = rawText.trim();
  if (!trimmed) return null;

  // 1 & 2. Try exact and normalized complete sentence match
  const directMatch = matchSinglePhrase(trimmed);
  if (directMatch) {
    return {
      isSequential: false,
      matchType: directMatch.matchType || 'exact',
      video: directMatch,
      originalText: trimmed
    };
  }

  // If user spoke multiple punctuated segments, check the newest segment first
  const segments = trimmed
    .split(/[\n\r.?!;,\u0964\u0965]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length > 1) {
    for (let i = segments.length - 1; i >= 0; i--) {
      const segMatch = matchSinglePhrase(segments[i]);
      if (segMatch) {
        return {
          isSequential: false,
          matchType: 'normalized',
          video: segMatch,
          originalText: segments[i]
        };
      }
    }
  }

  // 3. Word-by-word sequential playback
  const seqMatch = matchSequentialWords(trimmed);
  if (seqMatch) {
    return seqMatch;
  }

  // 4. No matching video available
  return null;
};
