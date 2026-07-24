// VEXA Knowledge Base — English + Hinglish replies

const vexaKnowledgeBase = [
  {
    intent: "LANGUAGE_HELP",
    keywords: [
      "hindi aati", "hindi jaanti", "hindi jaante", "know hindi", "speak hindi",
      "hindi mein baat", "hindi bol", "क्या तुम्हें हिंदी आती है", "हिंदी आती है",
    ],
    answer: "🇮🇳 Yes! I understand basic Hindi and Hinglish. You can ask me questions in Hindi or Hinglish too, like 'upload kaise kare'.",
    answerHi: "🇮🇳 Haan! Mujhe basic Hindi aur Hinglish samajh aati hai. Aap mujhse Hindi ya Hinglish mein bhi sawaal pooch sakte hain, jaise 'upload kaise kare' ya 'folder kaise banaye'.",
  },
  {
    intent: "GREETING",
    keywords: [
      "hi", "hii", "hiii", "hello", "hey", "namaste", "helo", "namaskar",
      "kese ho", "kaise ho", "नमस्ते", "नमस्कार", "हैलो",
    ],
    answer: "👋 Hello! I'm VEXA, your VAULTX assistant. Ask me about uploading, finding, or managing your documents!",
    answerHi: "👋 Namaste! Main VEXA hoon, aapki VAULTX assistant. Mujhse document upload, dhundhna, ya manage karne ke baare mein poochiye!",
  },
  {
    intent: "UPLOAD_HELP",
    keywords: [
      "upload", "add", "store", "save", "submit", "uplod", "upload kaise", "upload kaise kare",
      "document upload", "file upload", "kaise upload", "dalna", "dalu", "daalu",
      "अपलोड", "अपलोड कैसे करें", "फाइल कैसे डालें", "दस्तावेज़ अपलोड",
    ],
    answer: "📂 To upload a document: go to the **Upload** page from the navbar, choose your file, select a folder/category, and click **Upload Document**.",
    answerHi: "📂 Document upload karne ke liye: navbar se **Upload** page pe jaayein, apni file chunein, folder/category select karein, aur **Upload Document** button dabayein.",
  },
  {
    intent: "DOWNLOAD_HELP",
    keywords: [
      "download", "downlod", "export", "save file", "download kaise", "download kaise kare",
      "kaise download", "nikalna", "डाउनलोड", "डाउनलोड कैसे करें",
    ],
    answer: "⬇️ You can download any document from the **Documents** page — just click the green **Download** button on the file you want.",
    answerHi: "⬇️ Aap koi bhi document **Documents** page se download kar sakte hain — bas us file ke green **Download** button pe click karein.",
  },
  {
    intent: "DELETE_HELP",
    keywords: [
      "delete", "remove", "erase", "trash", "delete kaise", "hatana", "mitana", "kaise delete",
      "document delete", "डिलीट", "हटाना", "डिलीट कैसे करें",
    ],
    answer: "🗑️ To delete a document, open the **Documents** page and click the red **Delete** button next to the file. This action cannot be undone yet, so be careful!",
    answerHi: "🗑️ Document delete karne ke liye **Documents** page kholein aur file ke aage wale laal **Delete** button pe click karein. Ye action wapas nahi ho sakta, isliye dhyan se karein!",
  },
  {
    intent: "FAVOURITE_HELP",
    keywords: [
      "favourite", "favorite", "star", "important", "pasandida", "favourite kaise",
      "पसंदीदा", "स्टार",
    ],
    answer: "⭐ Click the star icon next to any document in the **Documents** page to mark it as favourite. You can see your favourite count on the Dashboard.",
    answerHi: "⭐ Kisi bhi document ko favourite banane ke liye **Documents** page pe star icon pe click karein. Favourite count aap Dashboard pe dekh sakte hain.",
  },
  {
    intent: "FOLDER_HELP",
    keywords: [
      "folder", "folders", "organize", "directory", "folder kaise", "folder banana",
      "naya folder", "folder create", "फोल्डर", "फोल्डर कैसे बनाएं", "नया फोल्डर",
    ],
    answer: "📁 Go to the **Folders** page to create a new folder. While uploading, you can also choose which folder to save the document into.",
    answerHi: "📁 Naya folder banane ke liye **Folders** page pe jaayein. Upload karte waqt aap ye bhi choose kar sakte hain ki document kis folder mein save karna hai.",
  },
  {
    intent: "AADHAAR",
    keywords: ["aadhaar", "aadhar", "aadhr", "adhar", "aadhar card", "आधार", "आधार कार्ड"],
    answer: "🪪 You can upload your Aadhaar card from the Upload page — just select **Aadhaar** as the category so it's easy to find later.",
    answerHi: "🪪 Aap apna Aadhaar card Upload page se upload kar sakte hain — bas category mein **Aadhaar** select karein taaki baad mein aasani se mil jaye.",
  },
  {
    intent: "PAN",
    keywords: ["pan", "pan card", "pancard", "पैन", "पैन कार्ड"],
    answer: "💳 To upload your PAN Card, use the Upload page and select **PAN Card** as the category.",
    answerHi: "💳 PAN Card upload karne ke liye Upload page use karein aur category mein **PAN Card** select karein.",
  },
  {
    intent: "PASSPORT",
    keywords: ["passport", "pasport", "passprt", "पासपोर्ट"],
    answer: "🛂 You can upload your Passport from the Upload page — choose **Passport** as the category.",
    answerHi: "🛂 Aap apna Passport Upload page se upload kar sakte hain — category mein **Passport** chunein.",
  },
  {
    intent: "DRIVING_LICENSE",
    keywords: ["driving license", "dl", "license", "licence", "ड्राइविंग लाइसेंस", "लाइसेंस"],
    answer: "🚗 You can upload your Driving License from the Upload page — choose **Driving License** as the category.",
    answerHi: "🚗 Aap apna Driving License Upload page se upload kar sakte hain — category mein **Driving License** chunein.",
  },
  {
    intent: "PROFILE_HELP",
    keywords: [
      "profile", "account", "photo", "picture", "username", "profile photo",
      "photo kaise badle", "profile kaise dekhu", "प्रोफाइल", "फोटो कैसे बदलें",
    ],
    answer: "👤 Visit the **Profile** page to view your account details or change your profile photo.",
    answerHi: "👤 Apni account details dekhne ya profile photo badalne ke liye **Profile** page pe jaayein.",
  },
  {
    intent: "SEARCH_HELP",
    keywords: [
      "search", "find", "locate", "dhund", "dhundo", "kahan hai", "kaise dhunde",
      "खोजना", "ढूंढना", "कहां है",
    ],
    answer: "🔍 Use the search bar on the **Documents** page to quickly find a file by name, or filter by category using the dropdown.",
    answerHi: "🔍 File jaldi dhundhne ke liye **Documents** page ke search bar ka use karein, ya dropdown se category filter karein.",
  },
  {
    intent: "DASHBOARD_HELP",
    keywords: ["dashboard", "home page", "stats", "storage used", "total documents", "डैशबोर्ड"],
    answer: "🏠 The **Dashboard** shows your total documents, storage used, favourites, categories, and recent uploads — all in one place.",
    answerHi: "🏠 **Dashboard** pe aapke total documents, storage used, favourites, categories, aur recent uploads — sab ek hi jagah dikhte hain.",
  },
  {
    intent: "STORAGE_HELP",
    keywords: ["storage", "space", "kitni jagah", "storage kitna", "mb", "kb", "स्टोरेज", "कितनी जगह"],
    answer: "💾 Your storage usage is shown on the Dashboard under **Storage Used**. It updates automatically as you upload or delete files.",
    answerHi: "💾 Aapka storage usage Dashboard pe **Storage Used** ke andar dikhta hai. Ye upload ya delete karte hi automatically update ho jata hai.",
  },
  {
    intent: "CATEGORY_HELP",
    keywords: ["category", "categories", "type of document", "categorize", "श्रेणी"],
    answer: "🏷️ When uploading, you can select a category like Aadhaar, PAN Card, Passport, Education, Banking, Medical, or Other to keep things organized.",
    answerHi: "🏷️ Upload karte waqt aap category select kar sakte hain jaise Aadhaar, PAN Card, Passport, Education, Banking, Medical, ya Other — isse sab organized rehta hai.",
  },
  {
    intent: "THANKS",
    keywords: ["thanks", "thank you", "thnx", "ty", "dhanyavad", "shukriya", "धन्यवाद", "शुक्रिया"],
    answer: "😊 You're welcome! Let me know if you need anything else.",
    answerHi: "😊 Koi baat nahi! Aur kuch chahiye ho to bataiye.",
  },
  {
    intent: "WHO_ARE_YOU",
    keywords: [
      "who are you", "what are you", "your name", "tum kaun ho", "aap kaun ho",
      "तुम कौन हो", "आप कौन हो",
    ],
    answer: "🤖 I'm VEXA — a fully custom-built assistant made just for VAULTX. No external AI, just built to help you manage your documents!",
    answerHi: "🤖 Main VEXA hoon — VAULTX ke liye khaas taur pe custom-built assistant. Koi external AI nahi, sirf aapke documents manage karne mein madad ke liye bani hoon!",
  },
  {
    intent: "HOW_ARE_YOU",
    keywords: ["how are you", "kaise ho tum", "kaisi ho", "कैसे हो"],
    answer: "😄 I'm doing great, thanks for asking! Ready to help you manage your VAULTX documents.",
    answerHi: "😄 Main bilkul theek hoon, poochne ke liye shukriya! Aapke VAULTX documents manage karne ke liye taiyaar hoon.",
  },
  {
    intent: "BYE",
    keywords: ["bye", "goodbye", "see you", "alvida", "chalta hu", "chalti hu", "अलविदा"],
    answer: "👋 Goodbye! Come back anytime you need help with your documents.",
    answerHi: "👋 Alvida! Jab bhi document se related madad chahiye, wapas aa jaana.",
  },
];

export default vexaKnowledgeBase;