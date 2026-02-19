export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface QuizModule {
  id: string;
  title: string;
  icon: string;
  description: string;
  color: string;
  questions: {
    english: QuizQuestion[];
    tamil: QuizQuestion[];
    hindi: QuizQuestion[];
  };
}

export const quizModules: QuizModule[] = [
  {
    id: "earthquake",
    title: "Earthquake Preparedness",
    icon: "🌍",
    description: "Learn how to prepare for and respond to earthquakes",
    color: "earthquake",
    questions: {
      english: [
        {
          id: 1,
          question: "What should you do immediately when you feel an earthquake?",
          options: ["Run outside", "Drop, Cover, and Hold On", "Stand in a doorway", "Get under a table"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "Where is the safest place to be during an earthquake indoors?",
          options: ["Under a sturdy desk", "In a doorway", "Near windows", "In the center of the room"],
          correctAnswer: 0
        },
        {
          id: 3,
          question: "How long should you hold your position during 'Drop, Cover, and Hold On'?",
          options: ["5 seconds", "Until shaking stops", "30 seconds", "1 minute"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "What should you avoid during an earthquake?",
          options: ["Taking cover", "Running to exits", "Staying calm", "Protecting your head"],
          correctAnswer: 1
        },
        {
          id: 5,
          question: "After an earthquake stops, what should you do first?",
          options: ["Check for injuries", "Run outside", "Call emergency services", "Take photos"],
          correctAnswer: 0
        },
        {
          id: 6,
          question: "What items should be in an earthquake emergency kit?",
          options: ["Water and food", "First aid supplies", "Flashlight and radio", "All of the above"],
          correctAnswer: 3
        },
        {
          id: 7,
          question: "How much water should you store per person for 3 days?",
          options: ["1 gallon", "2 gallons", "3 gallons", "5 gallons"],
          correctAnswer: 2
        },
        {
          id: 8,
          question: "If you're driving during an earthquake, you should:",
          options: ["Speed up", "Pull over safely", "Keep driving normally", "Get out of the car"],
          correctAnswer: 1
        },
        {
          id: 9,
          question: "What causes earthquakes?",
          options: ["Weather changes", "Tectonic plate movement", "Ocean tides", "Wind patterns"],
          correctAnswer: 1
        },
        {
          id: 10,
          question: "How often should you practice earthquake drills?",
          options: ["Once a year", "Every 6 months", "Monthly", "Weekly"],
          correctAnswer: 1
        }
      ],
      tamil: [
        {
          id: 1,
          question: "பூகம்பத்தை உணர்ந்தவுடன் நீங்கள் என்ன செய்ய வேண்டும்?",
          options: ["வெளியே ஓடவும்", "விழவும், மறைக்கவும், பிடித்துக் கொள்ளவும்", "வாசலில் நிற்கவும்", "மேஜையின் கீழ் செல்லவும்"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "வீட்டிற்குள் பூகம்பத்தின் போது எங்கே இருப்பது பாதுகாப்பானது?",
          options: ["உறுதியான மேஜையின் கீழ்", "வாசலில்", "ஜன்னல் அருகில்", "அறையின் மையத்தில்"],
          correctAnswer: 0
        },
        {
          id: 3,
          question: "'விழுங்கள், மறைக்கவும், பிடித்துக் கொள்ளுங்கள்' போது எவ்வளவு நேரம் இருக்க வேண்டும்?",
          options: ["5 நொடிகள்", "அதிர்வு நிற்கும் வரை", "30 நொடிகள்", "1 நிமிடம்"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "பூகம்பத்தின் போது நீங்கள் எதைத் தவிர்க்க வேண்டும்?",
          options: ["மறைவு எடுப்பது", "வெளியேறும் இடங்களுக்கு ஓடுவது", "அமைதியாக இருப்பது", "தலையைப் பாதுகாப்பது"],
          correctAnswer: 1
        },
        {
          id: 5,
          question: "பூகம்பம் நின்ற பிறகு முதலில் என்ன செய்ய வேண்டும்?",
          options: ["காயங்களைச் சரிபார்க்கவும்", "வெளியே ஓடவும்", "அவசர சேவைகளை அழைக்கவும்", "புகைப்படம் எடுக்கவும்"],
          correctAnswer: 0
        },
        {
          id: 6,
          question: "பூகம்ப அவசரகால கிட்டில் என்ன பொருட்கள் இருக்க வேண்டும்?",
          options: ["தண்ணீர் மற்றும் உணவு", "முதலுதவி பொருட்கள்", "டார்ச் மற்றும் ரேடியோ", "மேலே உள்ள அனைத்தும்"],
          correctAnswer: 3
        },
        {
          id: 7,
          question: "3 நாட்களுக்கு ஒரு நபருக்கு எவ்வளவு தண்ணீர் சேமித்து வைக்க வேண்டும்?",
          options: ["1 கேலன்", "2 கேலன்", "3 கேலன்", "5 கேலன்"],
          correctAnswer: 2
        },
        {
          id: 8,
          question: "பூகம்பத்தின் போது நீங்கள் ஓட்டிக் கொண்டிருந்தால்:",
          options: ["வேகமாக செல்லவும்", "பாதுகாப்பாக நிறுத்தவும்", "சாதாரணமாக ஓட்டவும்", "காரிலிருந்து இறங்கவும்"],
          correctAnswer: 1
        },
        {
          id: 9,
          question: "பூகம்பங்களுக்கு என்ன காரணம்?",
          options: ["வானிலை மாற்றங்கள்", "டெக்டானிக் தட்டு இயக்கம்", "கடல் அலைகள்", "காற்று வடிவங்கள்"],
          correctAnswer: 1
        },
        {
          id: 10,
          question: "பூகம்ப பயிற்சிகளை எவ்வளவு அடிக்கடி செய்ய வேண்டும்?",
          options: ["வருடத்திற்கு ஒருமுறை", "6 மாதங்களுக்கு ஒருமுறை", "மாதந்தோறும்", "வாரந்தோறும்"],
          correctAnswer: 1
        }
      ],
      hindi: [
        {
          id: 1,
          question: "भूकंप महसूस होते ही आपको तुरंत क्या करना चाहिए?",
          options: ["बाहर भागें", "झुकें, छुपें और पकड़ें", "दरवाजे में खड़े हों", "मेज के नीचे जाएं"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "घर के अंदर भूकंप के दौरान सबसे सुरक्षित जगह कहां है?",
          options: ["मजबूत मेज के नीचे", "दरवाजे में", "खिड़कियों के पास", "कमरे के बीच में"],
          correctAnswer: 0
        },
        {
          id: 3,
          question: "'झुकें, छुपें और पकड़ें' के दौरान आपको कितनी देर तक अपनी स्थिति बनाए रखनी चाहिए?",
          options: ["5 सेकंड", "हिलना बंद होने तक", "30 सेकंड", "1 मिनट"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "भूकंप के दौरान आपको क्या करने से बचना चाहिए?",
          options: ["आश्रय लेना", "निकास की ओर भागना", "शांत रहना", "अपने सिर की सुरक्षा करना"],
          correctAnswer: 1
        },
        {
          id: 5,
          question: "भूकंप रुकने के बाद सबसे पहले क्या करना चाहिए?",
          options: ["चोटों की जांच करें", "बाहर भागें", "आपातकालीन सेवाओं को कॉल करें", "तस्वीरें लें"],
          correctAnswer: 0
        },
        {
          id: 6,
          question: "भूकंप आपातकालीन किट में कौन सी वस्तुएं होनी चाहिए?",
          options: ["पानी और भोजन", "प्राथमिक चिकित्सा आपूर्ति", "टॉर्च और रेडियो", "उपरोक्त सभी"],
          correctAnswer: 3
        },
        {
          id: 7,
          question: "3 दिनों के लिए प्रति व्यक्ति कितना पानी स्टोर करना चाहिए?",
          options: ["1 गैलन", "2 गैलन", "3 गैलन", "5 गैलन"],
          correctAnswer: 2
        },
        {
          id: 8,
          question: "यदि भूकंप के दौरान आप गाड़ी चला रहे हैं तो आपको:",
          options: ["तेज़ी से चलाना चाहिए", "सुरक्षित रूप से रोकना चाहिए", "सामान्य रूप से चलाते रहना चाहिए", "कार से बाहर निकलना चाहिए"],
          correctAnswer: 1
        },
        {
          id: 9,
          question: "भूकंप का कारण क्या है?",
          options: ["मौसम में बदलाव", "टेक्टोनिक प्लेट की गति", "समुद्री ज्वार", "हवा के पैटर्न"],
          correctAnswer: 1
        },
        {
          id: 10,
          question: "भूकंप अभ्यास कितनी बार करना चाहिए?",
          options: ["साल में एक बार", "हर 6 महीने में", "मासिक", "साप्ताहिक"],
          correctAnswer: 1
        }
      ]
    }
  },
  {
    id: "fire",
    title: "Fire Safety",
    icon: "🔥",
    description: "Master fire prevention and emergency response",
    color: "fire",
    questions: {
      english: [
        {
          id: 1,
          question: "What is the first thing to do when you discover a fire?",
          options: ["Try to put it out", "Alert others and call for help", "Take photos", "Open windows"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "What does the acronym PASS stand for in fire extinguisher use?",
          options: ["Pull, Aim, Squeeze, Sweep", "Push, Alert, Stop, Save", "Point, Activate, Spray, Stop", "Prepare, Assess, Secure, Save"],
          correctAnswer: 0
        },
        {
          id: 3,
          question: "If your clothes catch fire, what should you do?",
          options: ["Run to get help", "Stop, Drop, and Roll", "Jump in water", "Remove clothes quickly"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "How often should smoke alarm batteries be changed?",
          options: ["Every month", "Every 6 months", "Every year", "Every 2 years"],
          correctAnswer: 2
        },
        {
          id: 5,
          question: "What should you do if you're trapped in a room during a fire?",
          options: ["Open all windows", "Stay low and seal cracks", "Break down the door", "Hide under furniture"],
          correctAnswer: 1
        },
        {
          id: 6,
          question: "Which type of fire extinguisher is used for electrical fires?",
          options: ["Water", "Foam", "Class C/CO2", "Sand"],
          correctAnswer: 2
        },
        {
          id: 7,
          question: "What is the leading cause of house fires?",
          options: ["Electrical problems", "Cooking accidents", "Heating equipment", "Smoking"],
          correctAnswer: 1
        },
        {
          id: 8,
          question: "How low should you stay when escaping through smoke?",
          options: ["Standing upright", "Crouching slightly", "Crawling on hands and knees", "Lying flat"],
          correctAnswer: 2
        },
        {
          id: 9,
          question: "What should you never use on a grease fire?",
          options: ["Baking soda", "Fire extinguisher", "Water", "Salt"],
          correctAnswer: 2
        },
        {
          id: 10,
          question: "How often should fire escape plans be practiced?",
          options: ["Once a year", "Every 6 months", "Monthly", "Twice a year"],
          correctAnswer: 3
        }
      ],
      tamil: [
        {
          id: 1,
          question: "தீ பிடித்ததைக் கண்டறிந்தவுடன் முதலில் என்ன செய்ய வேண்டும்?",
          options: ["அதை அணைக்க முயற்சிக்கவும்", "மற்றவர்களை எச்சரித்து உதவி கேட்கவும்", "புகைப்படம் எடுக்கவும்", "ஜன்னல்களைத் திறக்கவும்"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "தீ அணைக்கும் கருவி பயன்பாட்டில் PASS என்ற சுருக்கம் என்ன?",
          options: ["இழுக்க, இலக்கு, அழுத்த, துடைக்க", "தள்ள, எச்சரிக்க, நிறுத்த, காப்பாற்ற", "சுட்ட, செயல்படுத்த, தெளிக்க, நிறுத்த", "தயார், மதிப்பீடு, பாதுகாப்பு, சேமிப்பு"],
          correctAnswer: 0
        },
        {
          id: 3,
          question: "உங்கள் ஆடைகளில் தீ பிடித்தால் என்ன செய்ய வேண்டும்?",
          options: ["உதவி பெற ஓடவும்", "நிறுத்து, விழவும், உருளவும்", "தண்ணீரில் குதிக்கவும்", "ஆடைகளை விரைவாக கழற்றவும்"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "புகை அலாரம் பேட்டரிகள் எவ்வளவு அடிக்கடி மாற்றப்பட வேண்டும்?",
          options: ["ஒவ்வொரு மாதமும்", "ஒவ்வொரு 6 மாதங்களிலும்", "ஒவ்வொரு வருடமும்", "ஒவ்வொரு 2 வருடங்களிலும்"],
          correctAnswer: 2
        },
        {
          id: 5,
          question: "தீ விபத்தின் போது நீங்கள் ஒரு அறையில் சிக்கிக் கொண்டால் என்ன செய்ய வேண்டும்?",
          options: ["எல்லா ஜன்னல்களையும் திறக்கவும்", "குறைவாக இருங்கள் மற்றும் விரிசல்களை மூடவும்", "கதவை உடைக்கவும்", "மரச்சாமான்களின் கீழ் மறைக்கவும்"],
          correctAnswer: 1
        },
        {
          id: 6,
          question: "மின்சார தீக்கு எந்த வகையான தீ அணைப்பான் பயன்படுத்தப்படுகிறது?",
          options: ["தண்ணீர்", "நுரை", "வகுப்பு C/CO2", "மணல்"],
          correctAnswer: 2
        },
        {
          id: 7,
          question: "வீட்டுத் தீ விபத்துக்கு முக்கிய காரணம் என்ன?",
          options: ["மின்சார பிரச்சினைகள்", "சமையல் விபத்துகள்", "வெப்ப உபகரணங்கள்", "புகைபிடித்தல்"],
          correctAnswer: 1
        },
        {
          id: 8,
          question: "புகையின் வழியாக தப்பிக்கும் போது எவ்வளவு குறைவாக இருக்க வேண்டும்?",
          options: ["நேராக நிற்பது", "சற்று குனிந்து", "கைகள் மற்றும் முழங்கால்களில் ஊர்ந்து", "தட்டையாக படுத்திருப்பது"],
          correctAnswer: 2
        },
        {
          id: 9,
          question: "கிரீஸ் தீயில் நீங்கள் எதைப் பயன்படுத்தக் கூடாது?",
          options: ["பேக்கிங் சோடா", "தீ அணைப்பான்", "தண்ணீர்", "உப்பு"],
          correctAnswer: 2
        },
        {
          id: 10,
          question: "தீ தப்பிக்கும் திட்டங்கள் எவ்வளவு அடிக்கடி பயிற்சி செய்யப்பட வேண்டும்?",
          options: ["வருடத்திற்கு ஒருமுறை", "ஒவ்வொரு 6 மாதங்களிலும்", "மாதாந்தரம்", "வருடத்திற்கு இரண்டு முறை"],
          correctAnswer: 3
        }
      ],
      hindi: [
        {
          id: 1,
          question: "आग की खोज करते ही सबसे पहले क्या करना चाहिए?",
          options: ["इसे बुझाने की कोशिश करें", "दूसरों को सचेत करें और मदद के लिए कॉल करें", "तस्वीरें लें", "खिड़कियां खोलें"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "अग्निशामक के उपयोग में PASS का संक्षिप्त रूप क्या है?",
          options: ["खींचें, निशाना, दबाएं, बुहारें", "धकेलें, सचेत करें, रोकें, बचाएं", "इशारा करें, सक्रिय करें, स्प्रे करें, रोकें", "तैयार करें, आकलन करें, सुरक्षित करें, बचाएं"],
          correctAnswer: 0
        },
        {
          id: 3,
          question: "यदि आपके कपड़ों में आग लग जाए तो क्या करना चाहिए?",
          options: ["मदद के लिए भागें", "रुकें, गिरें, और लुढ़कें", "पानी में कूदें", "कपड़े जल्दी उतारें"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "स्मोक अलार्म की बैटरी कितनी बार बदलनी चाहिए?",
          options: ["हर महीने", "हर 6 महीने", "हर साल", "हर 2 साल"],
          correctAnswer: 2
        },
        {
          id: 5,
          question: "आग के दौरान यदि आप कमरे में फंस गए हैं तो क्या करना चाहिए?",
          options: ["सभी खिड़कियां खोलें", "नीचे रहें और दरारों को बंद करें", "दरवाजा तोड़ें", "फर्नीचर के नीचे छुपें"],
          correctAnswer: 1
        },
        {
          id: 6,
          question: "बिजली की आग के लिए किस प्रकार का अग्निशामक उपयोग किया जाता है?",
          options: ["पानी", "फोम", "क्लास C/CO2", "रेत"],
          correctAnswer: 2
        },
        {
          id: 7,
          question: "घरेलू आग का मुख्य कारण क्या है?",
          options: ["बिजली की समस्याएं", "खाना पकाने की दुर्घटनाएं", "हीटिंग उपकरण", "धूम्रपान"],
          correctAnswer: 1
        },
        {
          id: 8,
          question: "धुएं से बचते समय कितना नीचे रहना चाहिए?",
          options: ["सीधे खड़े होकर", "थोड़ा झुककर", "हाथों और घुटनों पर रेंगते हुए", "सपाट लेटे हुए"],
          correctAnswer: 2
        },
        {
          id: 9,
          question: "तेल की आग पर आपको कभी क्या उपयोग नहीं करना चाहिए?",
          options: ["बेकिंग सोडा", "अग्निशामक", "पानी", "नमक"],
          correctAnswer: 2
        },
        {
          id: 10,
          question: "आग से बचने की योजनाओं का अभ्यास कितनी बार करना चाहिए?",
          options: ["साल में एक बार", "हर 6 महीने", "मासिक", "साल में दो बार"],
          correctAnswer: 3
        }
      ]
    }
  },
  {
    id: "flood",
    title: "Flood Response",
    icon: "🌊",
    description: "Understand flood risks and safety measures",
    color: "flood",
    questions: {
      english: [
        {
          id: 1,
          question: "What should you do if you encounter flood water while driving?",
          options: ["Drive through slowly", "Turn around, don't drown", "Speed up to get through", "Open windows"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "How much water can sweep a car away?",
          options: ["6 inches", "12 inches", "18 inches", "24 inches"],
          correctAnswer: 1
        },
        {
          id: 3,
          question: "During a flood warning, what should you do first?",
          options: ["Go outside to see", "Move to higher ground", "Take photos", "Call friends"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "What items should be in a flood emergency kit?",
          options: ["Waterproof documents", "Battery radio", "Non-perishable food", "All of the above"],
          correctAnswer: 3
        },
        {
          id: 5,
          question: "If you're trapped in a building during a flood, where should you go?",
          options: ["Basement", "Ground floor", "Highest floor possible", "Outside"],
          correctAnswer: 2
        },
        {
          id: 6,
          question: "What depth of moving water can knock you down?",
          options: ["3 inches", "6 inches", "9 inches", "12 inches"],
          correctAnswer: 1
        },
        {
          id: 7,
          question: "After a flood, what should you avoid?",
          options: ["Flood water", "Damaged buildings", "Electrical hazards", "All of the above"],
          correctAnswer: 3
        },
        {
          id: 8,
          question: "What causes flash floods?",
          options: ["Heavy rainfall", "Dam failure", "Storm surge", "All of the above"],
          correctAnswer: 3
        },
        {
          id: 9,
          question: "How long can flood water remain contaminated?",
          options: ["1 day", "1 week", "Several weeks", "1 month"],
          correctAnswer: 2
        },
        {
          id: 10,
          question: "What should you do before flood season?",
          options: ["Create evacuation plan", "Prepare emergency kit", "Know evacuation routes", "All of the above"],
          correctAnswer: 3
        }
      ],
      tamil: [
        {
          id: 1,
          question: "வாহனம் ஓட்டும் போது வெள்ளப் பெருக்கை சந்தித்தால் என்ன செய்ய வேண்டும்?",
          options: ["மெதுவாக ஓட்டவும்", "திரும்பவும், மூழ்க வேண்டாம்", "வேகமாக கடந்து செல்லவும்", "ஜன்னல்களைத் திறக்கவும்"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "எவ்வளவு தண்ணீர் ஒரு காரை அடித்துச் செல்ல முடியும்?",
          options: ["6 அங்குலம்", "12 அங்குலம்", "18 அங்குலம்", "24 அங்குலம்"],
          correctAnswer: 1
        },
        {
          id: 3,
          question: "வெள்ளப் பெருக்கு எச்சரிக்கையின் போது முதலில் என்ன செய்ய வேண்டும்?",
          options: ["பார்க்க வெளியே செல்லவும்", "உயரமான இடத்திற்கு செல்லவும்", "புகைப்படம் எடுக்கவும்", "நண்பர்களை அழைக்கவும்"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "வெள்ளப்பெருக்கு அவசரகால கிட்டில் என்னென்ன பொருட்கள் இருக்க வேண்டும்?",
          options: ["நீர்ப்புகா ஆவணங்கள்", "பேட்டரி ரேடியோ", "கெடாத உணவு", "மேலே உள்ள அனைத்தும்"],
          correctAnswer: 3
        },
        {
          id: 5,
          question: "வெள்ளப்பெருக்கின் போது நீங்கள் ஒரு கட்டிடத்தில் சிக்கியிருந்தால் எங்கே செல்ல வேண்டும்?",
          options: ["அடித்தளம்", "தரைத்தளம்", "முடிந்தவரை உயரமான மாடி", "வெளியே"],
          correctAnswer: 2
        },
        {
          id: 6,
          question: "எவ்வளவு ஆழமான நகரும் தண்ணீர் உங்களை கீழே தள்ளலாம்?",
          options: ["3 அங்குலம்", "6 அங்குலம்", "9 அங்குலம்", "12 அங்குலம்"],
          correctAnswer: 1
        },
        {
          id: 7,
          question: "வெள்ளப்பெருக்கிற்கு பிறகு நீங்கள் எதைத் தவிர்க்க வேண்டும்?",
          options: ["வெள்ளத் தண்ணீர்", "சேதமடைந்த கட்டிடங்கள்", "மின்சார ஆபத்துகள்", "மேலே உள்ள அனைத்தும்"],
          correctAnswer: 3
        },
        {
          id: 8,
          question: "திடீர் வெள்ளப்பெருக்குக்கு என்ன காரணம்?",
          options: ["கனமழை", "அணை உடைந்தது", "புயல் அலை", "மேலே உள்ள அனைத்தும்"],
          correctAnswer: 3
        },
        {
          id: 9,
          question: "வெள்ளத் தண்ணீர் எவ்வளவு காலம் மாசுபட்ட நிலையில் இருக்க முடியும்?",
          options: ["1 நாள்", "1 வாரம்", "பல வாரங்கள்", "1 மாதம்"],
          correctAnswer: 2
        },
        {
          id: 10,
          question: "வெள்ளப்பெருக்கு காலத்திற்கு முன் நீங்கள் என்ன செய்ய வேண்டும்?",
          options: ["வெளியேற்ற திட்டம் உருவாக்கவும்", "அவசரகால கிட் தயார் செய்யவும்", "வெளியேற்ற வழிகளை அறியவும்", "மேலே உள்ள அனைத்தும்"],
          correctAnswer: 3
        }
      ],
      hindi: [
        {
          id: 1,
          question: "ड्राइविंग के दौरान बाढ़ के पानी का सामना करने पर क्या करना चाहिए?",
          options: ["धीरे-धीरे ड्राइव करें", "मुड़ जाएं, डूबें नहीं", "तेज़ी से निकलें", "खिड़कियां खोलें"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "कितना पानी एक कार को बहा सकता है?",
          options: ["6 इंच", "12 इंच", "18 इंच", "24 इंच"],
          correctAnswer: 1
        },
        {
          id: 3,
          question: "बाढ़ की चेतावनी के दौरान सबसे पहले क्या करना चाहिए?",
          options: ["देखने के लिए बाहर जाएं", "ऊंची जगह जाएं", "तस्वीरें लें", "दोस्तों को कॉल करें"],
          correctAnswer: 1
        },
        {
          id: 4,
          question: "बाढ़ आपातकालीन किट में कौन सी वस्तुएं होनी चाहिए?",
          options: ["वाटरप्रूफ दस्तावेज", "बैटरी रेडियो", "खराब न होने वाला भोजन", "उपरोक्त सभी"],
          correctAnswer: 3
        },
        {
          id: 5,
          question: "बाढ़ के दौरान यदि आप किसी भवन में फंस गए हैं तो कहां जाना चाहिए?",
          options: ["तहखाना", "भूतल", "सबसे ऊंची मंजिल", "बाहर"],
          correctAnswer: 2
        },
        {
          id: 6,
          question: "कितनी गहराई का बहता पानी आपको गिरा सकता है?",
          options: ["3 इंच", "6 इंच", "9 इंच", "12 इंच"],
          correctAnswer: 1
        },
        {
          id: 7,
          question: "बाढ़ के बाद किससे बचना चाहिए?",
          options: ["बाढ़ का पानी", "क्षतिग्रस्त भवन", "बिजली के खतरे", "उपरोक्त सभी"],
          correctAnswer: 3
        },
        {
          id: 8,
          question: "अचानक बाढ़ का कारण क्या है?",
          options: ["भारी बारिश", "बांध टूटना", "तूफानी लहर", "उपरोक्त सभी"],
          correctAnswer: 3
        },
        {
          id: 9,
          question: "बाढ़ का पानी कितने समय तक दूषित रह सकता है?",
          options: ["1 दिन", "1 सप्ताह", "कई सप्ताह", "1 महीना"],
          correctAnswer: 2
        },
        {
          id: 10,
          question: "बाढ़ के मौसम से पहले क्या करना चाहिए?",
          options: ["निकासी योजना बनाएं", "आपातकालीन किट तैयार करें", "निकासी मार्ग जानें", "उपरोक्त सभी"],
          correctAnswer: 3
        }
      ]
    }
  }
];