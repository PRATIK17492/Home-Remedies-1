const remedies = {
  "back pain": {
    title: "Back Pain",
    symptoms: "Pain in lower or upper back",
    description: "Can occur due to strain, poor posture, or muscle tension.",
    remedies: ["Apply warm compress", "Massage with eucalyptus oil", "Do light stretching"],
    firstAid: ["Avoid lifting heavy weights", "Rest on a firm mattress"]
  },
  "body pain": {
    title: "Body Pain",
    symptoms: "Fatigue, soreness across muscles",
    description: "Usually caused by stress, infection, or overwork.",
    remedies: ["Take warm bath", "Stay hydrated", "Massage with coconut oil"],
    firstAid: ["Take rest", "Avoid cold exposure"]
  },
  "burn": {
    title: "Burn",
    symptoms: "Redness, swelling, or blistering",
    description: "Caused by heat, chemicals, or electricity.",
    remedies: ["Apply aloe vera gel", "Use cool water (not ice)"],
    firstAid: ["Do not burst blisters", "Cover with clean cloth"]
  },
  "cold": {
    title: "Cold",
    symptoms: "Runny nose, sneezing, congestion",
    description: "Common viral infection affecting the nose and throat.",
    remedies: ["Drink ginger tea", "Inhale steam", "Take honey and lemon"],
    firstAid: ["Keep warm", "Drink plenty of fluids"]
  },
  "cough": {
    title: "Cough",
    symptoms: "Throat irritation, frequent coughing",
    description: "Usually caused by infection or throat dryness.",
    remedies: ["Drink turmeric milk", "Inhale steam with eucalyptus oil", "Gargle with salt water"],
    firstAid: ["Avoid cold drinks", "Take honey with warm water"]
  },
  "sinus": {
    title: "Sinus",
    symptoms: "Headache, facial pressure, nasal congestion",
    description: "Sinus infection or allergy-related nasal blockage.",
    remedies: ["Inhale steam", "Drink ginger tea", "Apply warm compress on face"],
    firstAid: ["Avoid cold air", "Sleep with head elevated"]
  },
  "fever": {
    title: "Fever",
    symptoms: "High body temperature, chills",
    description: "Body’s response to infection.",
    remedies: ["Drink tulsi or coriander water", "Take rest"],
    firstAid: ["Cool sponge bath if temperature is high"]
  },
  "headache": {
    title: "Headache",
    symptoms: "Pain in head or temples",
    description: "Due to tension, stress, dehydration, or lack of sleep.",
    remedies: ["Massage forehead with peppermint oil", "Drink water", "Rest in quiet place"],
    firstAid: ["Avoid bright lights", "Relax with deep breaths"]
  },
  "hand pain": {
    title: "Hand Pain",
    symptoms: "Pain, stiffness, or swelling in hands",
    description: "Can occur due to strain, arthritis, or overuse.",
    remedies: ["Massage with mustard oil", "Apply warm compress", "Gentle hand stretching"],
    firstAid: ["Avoid heavy lifting", "Keep hand elevated if swollen"]
  },
  "eye pain": {
    title: "Eye Pain",
    symptoms: "Pain, redness, or burning sensation in eyes",
    description: "Can be caused by strain, infection, or dryness.",
    remedies: ["Apply cold compress", "Wash eyes with rose water", "Rest eyes from screen use"],
    firstAid: ["Avoid rubbing eyes", "Use clean water to rinse if irritation"]
  },
  "leg pain": {
    title: "Leg Pain",
    symptoms: "Pain or cramps in legs",
    description: "Caused by fatigue, dehydration, or poor circulation.",
    remedies: ["Massage with sesame oil", "Stretch legs", "Soak feet in warm water with salt"],
    firstAid: ["Keep legs elevated", "Avoid standing for long periods"]
  },
  "chest pain": {
    title: "Chest Pain",
    symptoms: "Tightness or discomfort in chest",
    description: "May be due to acidity, gas, or muscle strain.",
    remedies: ["Drink cold milk for acidity", "Practice deep breathing", "Avoid heavy meals"],
    firstAid: ["Rest in upright position", "Seek doctor if pain persists"]
  },
  "hair fall": {
    title: "Hair Fall",
    symptoms: "Excessive hair loss while combing or bathing",
    description: "Caused by stress, hormonal imbalance, or poor nutrition.",
    remedies: ["Apply coconut or amla oil", "Eat protein-rich diet", "Use aloe vera gel"],
    firstAid: ["Avoid harsh shampoos", "Reduce stress"]
  },
  "tiredness": {
    title: "Tiredness",
    symptoms: "Fatigue, low energy, drowsiness",
    description: "Due to lack of sleep, nutrition, or dehydration.",
    remedies: ["Drink lemon water", "Take short nap", "Do light exercise"],
    firstAid: ["Eat fruits", "Stay hydrated"]
  },
  "muscle cramps": {
    title: "Muscle Cramps",
    symptoms: "Sudden tightening of muscles",
    description: "Caused by dehydration or electrolyte imbalance.",
    remedies: ["Massage with warm oil", "Drink banana smoothie", "Do gentle stretching"],
    firstAid: ["Apply heat pack", "Drink water with salt and sugar"]
  },
  "dull skin": {
    title: "Dull Skin",
    symptoms: "Lack of glow, dryness",
    description: "Due to dehydration, pollution, or lack of vitamins.",
    remedies: ["Apply honey and lemon pack", "Drink plenty of water", "Use aloe vera daily"],
    firstAid: ["Avoid harsh soaps", "Moisturize regularly"]
  },
  "swelling in hand": {
    title: "Swelling in Hand",
    symptoms: "Hand looks puffy or tight",
    description: "May result from injury, infection, or fluid retention.",
    remedies: ["Apply cold compress", "Keep hand elevated", "Massage gently with turmeric paste"],
    firstAid: ["Avoid tight jewelry", "Rest the affected hand"]
  },
  "swelling in legs": {
    title: "Swelling in Legs",
    symptoms: "Legs appear swollen, heavy feeling",
    description: "Can occur due to long standing, salt intake, or circulation issues.",
    remedies: ["Elevate legs", "Massage with mustard oil", "Reduce salt in diet"],
    firstAid: ["Avoid sitting too long", "Wear loose clothing"]
  },
  "whole body swelling": {
    title: "Whole Body Swelling",
    symptoms: "General puffiness in body or face",
    description: "Can occur due to kidney or water retention issues.",
    remedies: ["Drink coriander water", "Avoid excess salt", "Sleep properly"],
    firstAid: ["Consult doctor if severe", "Elevate legs while resting"]
  },
  "stomach pain": {
    title: "Stomach Pain",
    symptoms: "Pain or discomfort in abdomen",
    description: "Caused by indigestion, gas, or infection.",
    remedies: ["Drink ginger tea", "Eat light meals", "Use ajwain water"],
    firstAid: ["Avoid spicy food", "Rest and apply warm compress"]
  },
  "pimples": {
    title: "Pimples",
    symptoms: "Small red bumps on face or body",
    description: "Caused by oily skin, dirt, or hormonal imbalance.",
    remedies: ["Apply neem paste", "Use aloe vera", "Wash face twice daily"],
    firstAid: ["Avoid popping pimples", "Keep face clean"]
  },
  "common injuries": {
    title: "Common Injuries",
    symptoms: "Cuts, bruises, or small wounds",
    description: "Everyday minor injuries due to accidents or falls.",
    remedies: ["Apply turmeric paste", "Clean wound with antiseptic", "Cover with bandage"],
    firstAid: ["Keep area clean and dry", "Seek doctor if infection occurs"]
  }
};
