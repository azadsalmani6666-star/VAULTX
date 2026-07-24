import vexaKnowledgeBase from "../data/vexaKnowledgeBase";
import { getTrainingReply } from "./vexaTrainingHelper";

const fallbackAnswers = {
  en: [
    "I'm still learning that one! Try asking about upload, download, folders, or documents.",
    "I didn't quite get that yet. You can ask me things like 'how do I upload a document?'",
    "That's a bit new for me right now, I'm still growing my knowledge base!",
  ],
  hi: [
    "Ye mujhe abhi tak nahi pata! Upload, download, folders, ya documents ke baare mein poochiye.",
    "Mujhe ye samajh nahi aaya. Aap pooch sakte hain jaise 'document upload kaise kare?'",
    "Ye mere liye naya hai, main abhi seekh rahi hoon!",
  ],
};

const hinglishSignals = [
  "kaise", "kya", "hai", "hain", "mujhe", "aap", "tum", "kaha", "kahan",
  "karna", "karo", "kare", "chahiye", "acha", "theek", "haan", "nahi",
  "kar", "raha", "rahi", "wala", "wali", "mera", "meri", "tumhara", "dikhao", "dikha",
];

function containsDevanagari(text) {
  return /[\u0900-\u097F]/.test(text);
}

export function detectLanguage(message) {
  const lower = message.toLowerCase();
  if (containsDevanagari(lower)) return "hi";

  const words = lower.split(/\s+/).filter(Boolean);
  const hasHinglishWord = words.some((w) => hinglishSignals.includes(w));
  return hasHinglishWord ? "hi" : "en";
}

function levenshtein(a, b) {
  const matrix = [];

  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

function isFuzzyMatch(word, keyword) {
  if (word === keyword) return true;
  if (keyword.length < 4 || word.length < 4) return false;

  const maxDistance = keyword.length <= 5 ? 1 : 2;
  return levenshtein(word, keyword) <= maxDistance;
}

function hasPhrase(message, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp("\\b" + escaped + "\\b", "i");
  return regex.test(message);
}

export function getVexaReply(userMessage) {
  const message = userMessage.toLowerCase().trim();
  const words = message.split(/\s+/).filter(Boolean);
  const language = detectLanguage(userMessage);

  // Check training knowledge (Aadhaar, PAN, Passport, DL) FIRST
  const trainingReply = getTrainingReply(userMessage, language);
  if (trainingReply) {
    return trainingReply;
  }

  // Otherwise search the general knowledge base
  let bestMatch = null;
  let bestScore = 0;

  for (const entry of vexaKnowledgeBase) {
    let score = 0;

    for (const keyword of entry.keywords) {
      const lowerKeyword = keyword.toLowerCase();

      if (lowerKeyword.includes(" ")) {
        if (hasPhrase(message, lowerKeyword)) {
          score += 2;
        }
        continue;
      }

      if (words.includes(lowerKeyword)) {
        score += 2;
        continue;
      }

      for (const word of words) {
        if (isFuzzyMatch(word, lowerKeyword)) {
          score += 1;
          break;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore > 0) {
    if (language === "hi" && bestMatch.answerHi) {
      return bestMatch.answerHi;
    }
    return bestMatch.answer;
  }

  const options = fallbackAnswers[language] || fallbackAnswers.en;
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}