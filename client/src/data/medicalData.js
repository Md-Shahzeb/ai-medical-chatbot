// Static "directory" data used to power the recommendations panel.
export const doctors = [
  {
    id: "d1",
    initials: "PS",
    name: "Dr. Priya Sharma",
    specialty: "General Physician",
    rating: 4.9,
    status: "Available",
    tags: ["general", "fever", "headache", "cold", "fatigue", "default"],
  },
  {
    id: "d2",
    initials: "AM",
    name: "Dr. Arjun Mehta",
    specialty: "Internal Medicine",
    rating: 4.7,
    status: "Available",
    tags: ["stomach", "digestion", "fatigue", "general"],
  },
  {
    id: "d3",
    initials: "RK",
    name: "Dr. Riya Kapoor",
    specialty: "Pulmonologist",
    rating: 4.8,
    status: "Busy",
    tags: ["cough", "cold", "breathing", "chest"],
  },
  {
    id: "d4",
    initials: "SN",
    name: "Dr. Sameer Nair",
    specialty: "Orthopedic",
    rating: 4.6,
    status: "Available",
    tags: ["back", "joint", "pain"],
  },
  {
    id: "d5",
    initials: "AV",
    name: "Dr. Anjali Verma",
    specialty: "Neurologist",
    rating: 4.9,
    status: "Busy",
    tags: ["headache", "migraine", "dizziness"],
  },
  {
    id: "d6",
    initials: "KD",
    name: "Dr. Karan Desai",
    specialty: "Gastroenterologist",
    rating: 4.7,
    status: "Available",
    tags: ["stomach", "digestion", "nausea"],
  },
];

// Static OTC medicine catalogue used for the "Medicines" tab.
export const medicines = [
  {
    id: "m1",
    name: "Paracetamol 500mg",
    type: "Tablet · Fever & Pain Relief",
    note: "Take 1 tablet every 6-8 hours after food. Max 3/day.",
    tags: ["fever", "headache", "pain", "default", "back"],
  },
  {
    id: "m2",
    name: "Cetirizine 10mg",
    type: "Tablet · Antihistamine",
    note: "Take 1 tablet at night for runny nose, sneezing & allergy.",
    tags: ["cold", "allergy"],
  },
  {
    id: "m3",
    name: "ORS Rehydration Sachets",
    type: "Oral Rehydration Salts",
    note: "Mix 1 sachet in 1L clean water, sip through the day.",
    tags: ["fever", "stomach", "fatigue"],
  },
  {
    id: "m4",
    name: "Dextromethorphan Syrup",
    type: "Syrup · Cough Suppressant",
    note: "10ml every 6-8 hours for dry cough.",
    tags: ["cough"],
  },
  {
    id: "m5",
    name: "Antacid Gel",
    type: "Suspension · Antacid",
    note: "10ml after meals for acidity, bloating & stomach discomfort.",
    tags: ["stomach"],
  },
  {
    id: "m6",
    name: "Vitamin C + Zinc",
    type: "Effervescent Tablet · Immunity",
    note: "1 tablet daily dissolved in water to support recovery.",
    tags: ["cold", "fatigue", "fever", "default"],
  },
  {
    id: "m7",
    name: "Muscle Relaxant Gel",
    type: "Topical · Pain Relief",
    note: "Apply a thin layer on the affected area 2-3 times a day.",
    tags: ["back", "pain"],
  },
  {
    id: "m8",
    name: "Electrolyte Energy Drink",
    type: "Powder · Energy & Hydration",
    note: "1 scoop in water, useful for fatigue and low energy.",
    tags: ["fatigue", "default"],
  },
];

// Quick-reply chips shown above the message input.
export const quickReplies = [
  "I have a headache",
  "I have a fever",
  "I have a cough",
  "Stomach pain",
  "I have a cold",
  "Feeling tired",
];

// Keyword-driven "AI" responses. Each entry can match on multiple keywords.
// `tags` link the symptom to relevant doctors/medicines in the side panel.
const knowledgeBase = [
  {
    keywords: ["headache", "migraine", "head ache", "head pain"],
    tag: "headache",
    title: "Headache & Fatigue",
    snippet: "Tension headache symptoms...",
    reply:
      "I'm sorry to hear you have a headache. This is often caused by stress, dehydration, lack of sleep, or eye strain.\n\nHere's what can help:\n• Rest in a quiet, dark room for 20-30 minutes\n• Drink a glass of water — dehydration is a common trigger\n• Apply a cool compress to your forehead\n• Avoid screens for a while\n\nIf the headache is sudden, severe, or comes with vision changes, fever, or stiff neck, please seek medical attention right away. I've added a Neurologist and General Physician to your recommendations.",
  },
  {
    keywords: ["fever", "temperature", "chills", "high temp"],
    tag: "fever",
    title: "Fever Symptoms",
    snippet: "High temperature, chills...",
    reply:
      "Thanks for letting me know about the fever. A mild fever is often the body's way of fighting an infection.\n\nSuggestions:\n• Rest and stay hydrated with water, ORS, or warm fluids\n• Monitor your temperature every few hours\n• Light clothing and a cool room can help with chills\n• Paracetamol can help bring the fever down\n\nIf your temperature stays above 103°F (39.4°C), lasts more than 3 days, or is accompanied by breathing difficulty or rash, please consult a doctor promptly. I've added a General Physician to your recommendations.",
  },
  {
    keywords: ["cough", "throat", "sore throat", "cold", "flu", "runny nose", "sneeze", "congestion"],
    tag: "cold",
    title: "Seasonal Cold",
    snippet: "Runny nose and sore throat...",
    reply:
      "Sounds like classic cold/flu symptoms. These are usually viral and resolve within 7-10 days.\n\nSuggestions:\n• Warm fluids like soup, ginger tea, or honey-lemon water soothe a sore throat\n• Steam inhalation can ease congestion\n• Gargle with warm salt water for throat irritation\n• Get plenty of rest to help your immune system\n\nIf you also have chest tightness, breathlessness, or the cough lasts beyond 2 weeks, it's worth seeing a Pulmonologist. I've updated your recommendations accordingly.",
  },
  {
    keywords: ["stomach", "abdominal", "nausea", "vomit", "diarrhea", "indigestion", "bloating", "acidity"],
    tag: "stomach",
    title: "Stomach Pain",
    snippet: "After meal discomfort...",
    reply:
      "Stomach discomfort can stem from indigestion, acidity, food intolerance, or a mild infection.\n\nSuggestions:\n• Eat small, light meals — avoid spicy, oily, or heavy food for now\n• Sip warm water or ginger tea to ease nausea\n• An antacid can help with acidity or bloating\n• Stay hydrated, especially if you've had diarrhea or vomiting\n\nIf the pain is severe, persistent, or comes with fever or blood, please see a Gastroenterologist soon. I've added relevant specialists to your recommendations.",
  },
  {
    keywords: ["back pain", "backache", "lower back", "spine", "shoulder pain", "neck pain", "joint pain"],
    tag: "back",
    title: "Back Pain Query",
    snippet: "Lower back stiffness...",
    reply:
      "Back stiffness is often related to posture, muscle strain, or sitting for long periods.\n\nSuggestions:\n• Apply a warm compress or use a muscle relaxant gel on the area\n• Gentle stretching and short walks can relieve stiffness\n• Maintain good posture and avoid sitting for more than 45 minutes at a stretch\n• Over-the-counter pain relief (e.g., Paracetamol) can help with discomfort\n\nIf the pain radiates down your leg, causes numbness, or doesn't improve in a few days, an Orthopedic consultation is recommended. I've added one to your list.",
  },
  {
    keywords: ["tired", "fatigue", "exhausted", "no energy", "weak", "sleepy"],
    tag: "fatigue",
    title: "Fatigue & Low Energy",
    snippet: "Feeling low on energy...",
    reply:
      "Persistent tiredness can be linked to poor sleep, stress, dehydration, or nutritional gaps.\n\nSuggestions:\n• Aim for 7-8 hours of consistent sleep\n• Stay hydrated and eat balanced meals with enough iron and protein\n• Short breaks and light movement during the day can boost energy\n• A multivitamin or electrolyte supplement may help in the short term\n\nIf fatigue persists for more than 2 weeks despite rest, or comes with weight changes or breathlessness, a General Physician should run some basic checks. I've added one to your recommendations.",
  },
  {
    keywords: ["skin", "rash", "itch", "allergy", "allergic"],
    tag: "cold",
    title: "Skin Irritation",
    snippet: "Rash and itching...",
    reply:
      "Skin irritation or a rash is commonly caused by an allergic reaction, dryness, or contact with an irritant.\n\nSuggestions:\n• Avoid scratching the area to prevent further irritation\n• Apply a fragrance-free moisturizer\n• An antihistamine (like Cetirizine) can help with itching\n• Identify and avoid any new soaps, foods, or fabrics that may have triggered it\n\nIf the rash spreads quickly, blisters, or comes with swelling/difficulty breathing, seek urgent medical care.",
  },
  {
    keywords: ["chest pain", "breathless", "shortness of breath", "difficulty breathing"],
    tag: "cold",
    title: "Chest Discomfort",
    snippet: "Breathing difficulty...",
    reply:
      "Chest discomfort or breathing difficulty should always be taken seriously.\n\nWhile mild tightness can sometimes be linked to anxiety, acidity, or a respiratory infection, please don't wait it out if the pain is severe, radiates to your arm/jaw, or you feel very breathless — seek emergency care immediately.\n\nFor milder symptoms, sitting upright, slow breathing, and staying calm can help while you arrange to see a Pulmonologist, whom I've added to your recommendations.",
  },
];

const defaultReply =
  "Thanks for sharing that. While I can offer general guidance, I'd recommend describing your main symptom (e.g. \"headache\", \"fever\", \"cough\", \"stomach pain\", \"back pain\", or \"feeling tired\") so I can give more specific suggestions.\n\nIn general:\n• Stay hydrated and get adequate rest\n• Monitor your symptoms over the next 24 hours\n• If symptoms worsen, are severe, or you're concerned, please consult one of the doctors on the right.\n\nRemember, I provide general information only — always consult a licensed physician for medical advice.";

// Returns a structured response object for a given free-text user message.
export function getBotResponse(message) {
  const text = message.toLowerCase();

  for (const entry of knowledgeBase) {
    if (entry.keywords.some((kw) => text.includes(kw))) {
      return {
        reply: entry.reply,
        tag: entry.tag,
        title: entry.title,
        snippet: entry.snippet,
      };
    }
  }

  return {
    reply: defaultReply,
    tag: "default",
    title: "General Query",
    snippet: message.slice(0, 40) + (message.length > 40 ? "..." : ""),
  };
}

export function getRecommendedDoctors(tag) {
  const matched = doctors.filter((d) => d.tags.includes(tag));
  if (matched.length > 0) return matched.slice(0, 3);
  return doctors.filter((d) => d.tags.includes("general")).slice(0, 3);
}

// Generates example "Recent" consultations so a fresh chat looks populated,
// similar to the reference design. Each has its own short message history.
export function seedSessions() {
  const daysAgo = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d;
  };

  return [
    {
      id: "seed-1",
      title: "Headache & Fatigue",
      snippet: "Tension headache symptoms...",
      tag: "headache",
      createdAt: daysAgo(0),
      messages: [
        {
          id: "m-1",
          sender: "bot",
          text:
            "Hello! I'm your AI Medical Assistant. Please describe your symptoms and I'll help with recommendations.",
          time: daysAgo(0),
        },
        {
          id: "m-2",
          sender: "user",
          text: "I have a headache and I feel tired",
          time: daysAgo(0),
        },
        {
          id: "m-3",
          sender: "bot",
          text: getBotResponse("I have a headache and I feel tired").reply,
          time: daysAgo(0),
        },
      ],
    },
    {
      id: "seed-2",
      title: "Fever Symptoms",
      snippet: "High temperature, chills...",
      tag: "fever",
      createdAt: daysAgo(1),
      messages: [
        {
          id: "m-1",
          sender: "bot",
          text:
            "Hello! I'm your AI Medical Assistant. Please describe your symptoms and I'll help with recommendations.",
          time: daysAgo(1),
        },
        {
          id: "m-2",
          sender: "user",
          text: "I have a fever and chills",
          time: daysAgo(1),
        },
        {
          id: "m-3",
          sender: "bot",
          text: getBotResponse("I have a fever and chills").reply,
          time: daysAgo(1),
        },
      ],
    },
    {
      id: "seed-3",
      title: "Stomach Pain",
      snippet: "After meal discomfort...",
      tag: "stomach",
      createdAt: daysAgo(19),
      messages: [
        {
          id: "m-1",
          sender: "bot",
          text:
            "Hello! I'm your AI Medical Assistant. Please describe your symptoms and I'll help with recommendations.",
          time: daysAgo(19),
        },
        {
          id: "m-2",
          sender: "user",
          text: "My stomach hurts after eating",
          time: daysAgo(19),
        },
        {
          id: "m-3",
          sender: "bot",
          text: getBotResponse("My stomach hurts after eating").reply,
          time: daysAgo(19),
        },
      ],
    },
    {
      id: "seed-4",
      title: "Seasonal Cold",
      snippet: "Runny nose and sore throat...",
      tag: "cold",
      createdAt: daysAgo(21),
      messages: [
        {
          id: "m-1",
          sender: "bot",
          text:
            "Hello! I'm your AI Medical Assistant. Please describe your symptoms and I'll help with recommendations.",
          time: daysAgo(21),
        },
        {
          id: "m-2",
          sender: "user",
          text: "I have a runny nose and sore throat",
          time: daysAgo(21),
        },
        {
          id: "m-3",
          sender: "bot",
          text: getBotResponse("I have a runny nose and sore throat").reply,
          time: daysAgo(21),
        },
      ],
    },
    {
      id: "seed-5",
      title: "Back Pain Query",
      snippet: "Lower back stiffness...",
      tag: "back",
      createdAt: daysAgo(23),
      messages: [
        {
          id: "m-1",
          sender: "bot",
          text:
            "Hello! I'm your AI Medical Assistant. Please describe your symptoms and I'll help with recommendations.",
          time: daysAgo(23),
        },
        {
          id: "m-2",
          sender: "user",
          text: "My lower back feels stiff",
          time: daysAgo(23),
        },
        {
          id: "m-3",
          sender: "bot",
          text: getBotResponse("My lower back feels stiff").reply,
          time: daysAgo(23),
        },
      ],
    },
  ];
}

export function getRecommendedMedicines(tag) {
  const matched = medicines.filter((m) => m.tags.includes(tag));
  if (matched.length > 0) return matched.slice(0, 4);
  return medicines.filter((m) => m.tags.includes("default")).slice(0, 4);
}
