import trainingData from "../data/trainingData";

const categoryKeywordMap = {
  "Aadhaar Card": [
    "aadhaar", "aadhar", "aadhr", "adhar", "adhaar", "aadhaar card",
    "aadhar card", "आधार",
  ],
  "PAN Card": ["pan card", "pancard", "pan", "पैन"],
  "Passport": ["passport", "pasport", "पासपोर्ट"],
  "Driving License": ["driving license", "dl", "license", "licence", "लाइसेंस"],
};

const queryTypeKeywords = {
  documents: [
    "documents required", "which documents", "what documents", "kaunse document",
    "kya documents", "kya kagaz", "documents chahiye", "papers required",
  ],
  fees: [
    "fee", "fees", "cost", "price", "charge", "kitna paisa", "kitne paise",
    "kharcha", "payment",
  ],
  mistakes: [
    "mistake", "mistakes", "reject", "rejected", "error", "galti", "wrong",
    "avoid",
  ],
  renewal: [
    "renewal", "renew", "update", "correction", "correct", "badalna",
    "change", "reissue",
  ],
  steps: [
    "how to apply", "how do i apply", "apply kaise", "kaise banaye",
    "kaise banau", "process", "steps", "banane ka tarika", "kaise banega",
    "banwana", "banwaye", "bnana", "banana hai", "kaise banaun",
    "how to make", "how do i make", "make aadhaar", "make pan",
    "make passport", "make license", "make a", "how can i get",
    "how to get", "kaise milega",
  ],
  where: [
    "where to apply", "where can i apply", "kaha apply", "kahan banaye",
    "kaha se banaye",
  ],
};

function detectCategory(message) {
  for (const [category, keywords] of Object.entries(categoryKeywordMap)) {
    for (const kw of keywords) {
      if (message.includes(kw)) {
        return category;
      }
    }
  }
  return null;
}

function detectQueryType(message) {
  for (const [type, keywords] of Object.entries(queryTypeKeywords)) {
    for (const kw of keywords) {
      if (message.includes(kw)) {
        return type;
      }
    }
  }
  return null;
}

export function getTrainingReply(userMessage, language) {
  const message = userMessage.toLowerCase();

  const category = detectCategory(message);
  if (!category) return null;

  const data = trainingData[category];
  const queryType = detectQueryType(message);

  const isHi = language === "hi";

  if (queryType === "documents") {
    const list = data.documentsRequired.map((d) => "- " + d).join("\n");
    return isHi
      ? category + " ke liye ye documents chahiye:\n\n" + list
      : "Documents required for " + category + ":\n\n" + list;
  }

  if (queryType === "fees" && data.feesAndTime) {
    return isHi
      ? category + ":\nFee: " + data.feesAndTime.fee + "\nSamay: " + data.feesAndTime.time
      : category + ":\nFee: " + data.feesAndTime.fee + "\nProcessing Time: " + data.feesAndTime.time;
  }

  if (queryType === "mistakes" && data.commonMistakes) {
    const list = data.commonMistakes.map((m) => "- " + m).join("\n");
    return isHi
      ? category + " apply karte waqt ye galtiyan avoid karein:\n\n" + list
      : "Common mistakes to avoid for " + category + ":\n\n" + list;
  }

  if (queryType === "renewal" && data.renewalProcess) {
    const list = data.renewalProcess.steps
      .map((s, i) => (i + 1) + ". " + s)
      .join("\n");
    return category + " - " + data.renewalProcess.title + ":\n\n" + list;
  }

  if (queryType === "where") {
    return isHi
      ? category + " ke liye: " + data.whereToApply
      : "For " + category + ": " + data.whereToApply;
  }

  if (queryType === "steps") {
    const list = data.steps.map((s, i) => (i + 1) + ". " + s).join("\n");
    return isHi
      ? category + " banane ka process:\n\n" + list
      : "Process to get " + category + ":\n\n" + list;
  }

  // Default: general overview if category matched but no specific query type
  return isHi
    ? category + "\n\n" + data.about + "\n\nMujhse pooch sakte hain: documents chahiye, fees kitni hai, ya kaise apply karein."
    : category + "\n\n" + data.about + "\n\nAsk me about documents required, fees, or how to apply.";
}