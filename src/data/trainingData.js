const trainingData = {
  "Aadhaar Card": {
    icon: "🪪",
    about:
      "Aadhaar is a 12-digit unique identity number issued by UIDAI (Unique Identification Authority of India) to residents of India, based on biometric and demographic data.",
    documentsRequired: [
      "Proof of Identity: PAN Card, Passport, Voter ID, or Driving License",
      "Proof of Address: Utility bill, Bank passbook, or Rent agreement",
      "Proof of Date of Birth: Birth certificate or SSLC marksheet",
      "Passport-size photograph (for new enrollment)",
    ],
    whereToApply:
      "New enrollment must be done in person at the nearest Aadhaar Enrollment Center. You can locate one using the official UIDAI website. Existing Aadhaar holders can update details online via the myAadhaar portal.",
    steps: [
      "Locate the nearest Aadhaar Enrollment Center using UIDAI's center locator",
      "Carry original documents for identity, address, and date of birth proof",
      "Visit the center and fill out the enrollment form",
      "Complete biometric capture (fingerprints, iris scan, and photograph)",
      "Note down your Enrollment ID (EID) from the acknowledgment slip",
      "Download your e-Aadhaar after processing (usually within 90 days)",
    ],
    feesAndTime: {
      fee: "Free for new enrollment. ₹50 for demographic updates, ₹100 for biometric updates.",
      time: "7–90 days for new enrollment; online updates are usually reflected within 5–10 days.",
    },
    commonMistakes: [
      "Name spelling mismatch between Aadhaar application and supporting documents",
      "Blurry or incorrect address proof (must be recent, usually within 3 months)",
      "Not updating mobile number, which blocks OTP-based services later",
      "Providing an address proof not in the applicant's own name (for adults)",
    ],
    faqs: [
      {
        q: "Can I have more than one Aadhaar card?",
        a: "No, each person can have only one Aadhaar number. Having multiple is illegal and can be flagged by UIDAI's de-duplication system.",
      },
      {
        q: "Is Aadhaar mandatory for opening a bank account?",
        a: "Aadhaar is widely accepted as KYC, but banks are legally required to accept other valid ID proofs as alternatives.",
      },
      {
        q: "What if I lose my Aadhaar card?",
        a: "You can download a free e-Aadhaar or order a reprint (paid) using your Aadhaar number or Enrollment ID from the UIDAI website.",
      },
    ],
    renewalProcess: {
      title: "Update / Correction Process",
      description:
        "Aadhaar does not expire, but details (name, address, DOB, mobile number, photo) can be updated anytime.",
      steps: [
        "Visit the myAadhaar self-service portal (for demographic updates) or nearest enrollment center (for biometric updates)",
        "Select the type of update needed (name, address, DOB, mobile, photo, biometrics)",
        "Upload supporting documents as proof for the update",
        "Pay the applicable fee (if any) and submit the request",
        "Track the update status using your Update Request Number (URN)",
      ],
    },
    officialSite: "uidai.gov.in",
    videoId: "8tRXul1DC-s",
    importantNotes: [
      "Aadhaar has no expiry date, but keep your mobile number linked and updated for OTP-based services.",
      "Never share your Aadhaar OTP or biometric details with anyone claiming to help you 'update' your Aadhaar over phone or email.",
      "Always download the masked e-Aadhaar (which hides most digits) when sharing a copy publicly.",
    ],
  },
  "PAN Card": {
    icon: "💳",
    about:
      "PAN (Permanent Account Number) is a 10-character alphanumeric identifier issued by the Income Tax Department, mainly used for financial transactions and tax filing.",
    documentsRequired: [
      "Proof of Identity: Aadhaar, Voter ID, or Passport",
      "Proof of Address: Aadhaar, Utility bill, or Bank statement",
      "Proof of Date of Birth: Birth certificate or Aadhaar",
      "Passport-size photograph",
    ],
    whereToApply:
      "You can apply online through the Protean eGov (formerly NSDL) portal or the UTIITSL portal, or visit the nearest PAN service center.",
    steps: [
      "Visit the Protean eGov or UTIITSL website",
      "Fill Form 49A (for Indian citizens)",
      "Upload scanned copies of required documents and photograph",
      "Pay the applicable fee online",
      "Complete e-KYC (via Aadhaar OTP) or submit documents physically",
      "Receive your PAN card by post, or download the e-PAN online",
    ],
    feesAndTime: {
      fee: "₹107 (e-PAN, online, Indian address) to ₹1,017 (physical card, foreign address), approximately.",
      time: "e-PAN is usually issued within 48 hours; physical card delivery takes 15–20 working days.",
    },
    commonMistakes: [
      "Mismatch between name on Aadhaar and PAN application",
      "Using an old or low-quality photograph that fails verification",
      "Entering incorrect father's name or date of birth",
      "Not linking PAN with Aadhaar within the deadline, which can make PAN inoperative",
    ],
    faqs: [
      {
        q: "Is it mandatory to link PAN with Aadhaar?",
        a: "Yes, linking is mandatory for most taxpayers. An unlinked PAN can become inoperative, affecting banking and tax-related services.",
      },
      {
        q: "Can I apply for PAN without Aadhaar?",
        a: "It's possible using other identity documents, but Aadhaar-based e-KYC makes the process much faster.",
      },
      {
        q: "What happens if I have two PAN cards by mistake?",
        a: "Holding more than one PAN is illegal under the Income Tax Act. You must surrender the duplicate through the official portal.",
      },
    ],
    renewalProcess: {
      title: "Correction / Reprint Process",
      description:
        "PAN does not expire, but you can request corrections (name, address, photo) or a reprint if lost or damaged.",
      steps: [
        "Visit the Protean eGov or UTIITSL website and select 'Changes or Correction in PAN'",
        "Fill in the correction form with updated details",
        "Upload proof documents supporting the correction",
        "Pay the applicable fee",
        "Track your application using the acknowledgment number",
      ],
    },
    officialSite: "protean-tinpan.com / utiitsl.com",
    videoId: "BtUIy_Vnk-8",
    importantNotes: [
      "Linking PAN with Aadhaar is mandatory; an unlinked PAN can become inoperative and block banking/tax services.",
      "Never apply for a second PAN if you already have one, holding multiple PANs is illegal.",
      "Double-check your name and date of birth exactly match your Aadhaar before submitting.",
    ],
  },
  "Passport": {
    icon: "🛂",
    about:
      "A passport is an official travel document issued by the Government of India, required for international travel and used as valid identity/address proof.",
    documentsRequired: [
      "Proof of Address: Aadhaar, utility bill, or rent agreement",
      "Proof of Date of Birth: Birth certificate or Aadhaar",
      "Passport-size photographs (as per specification)",
      "Aadhaar card (recommended for faster verification)",
    ],
    whereToApply:
      "Applications are submitted online through the Passport Seva portal, followed by an in-person appointment at your nearest Passport Seva Kendra (PSK).",
    steps: [
      "Register an account on the Passport Seva Online Portal",
      "Fill in the application form (fresh or reissue)",
      "Pay the applicable fee online",
      "Schedule an appointment at your nearest PSK",
      "Visit the PSK with original documents for verification",
      "Complete police verification (if required)",
      "Receive your passport by post",
    ],
    feesAndTime: {
      fee: "₹1,500 for a normal 36-page passport (10-year validity); ₹2,000 for Tatkal.",
      time: "Normal: 30–45 days. Tatkal: 1–3 days after police verification (if applicable).",
    },
    commonMistakes: [
      "Address proof not matching the current residential address",
      "Missing or incomplete Annexures for special cases (minors, name change, etc.)",
      "Arriving at PSK without required original document set",
      "Incorrect ECNR/ECR category selection based on educational qualification",
    ],
    faqs: [
      {
        q: "How long is an Indian passport valid?",
        a: "A standard adult passport is valid for 10 years; passports for minors are valid for 5 years or until the child turns 18.",
      },
      {
        q: "Can I get a passport without an Aadhaar card?",
        a: "Yes, other valid documents like Voter ID or birth certificate can be used, but Aadhaar simplifies the verification process.",
      },
      {
        q: "What is Tatkal passport scheme?",
        a: "Tatkal is a faster processing scheme that issues a passport in a few days for an additional fee, ideal for urgent travel needs.",
      },
    ],
    renewalProcess: {
      title: "Renewal / Reissue Process",
      description:
        "Passports should be renewed before expiry, or reissued after expiry, name/address change, or damage.",
      steps: [
        "Log in to the Passport Seva Online Portal",
        "Select 'Apply for Fresh Passport/Reissue of Passport'",
        "Fill the reissue form with updated details",
        "Pay the fee and schedule a PSK appointment",
        "Submit your old passport along with required documents at the PSK",
        "Receive your renewed passport by post",
      ],
    },
    officialSite: "passportindia.gov.in",
    videoId: "Wf8uw3NOGSo",
    importantNotes: [
      "Book your PSK appointment only after successful online payment, payment does not guarantee a slot automatically.",
      "Carry both originals and self-attested photocopies of every document to your PSK appointment.",
      "Tatkal passports still require police verification in most cases, just after issuance instead of before.",
    ],
  },
  "Driving License": {
    icon: "🚗",
    about:
      "A Driving License (DL) is issued by the Regional Transport Office (RTO) and is legally required to operate a motor vehicle in India.",
    documentsRequired: [
      "Proof of Age: Birth certificate, Aadhaar, or 10th marksheet",
      "Proof of Address: Aadhaar, utility bill, or rent agreement",
      "Passport-size photographs",
      "Learner's License (required before applying for a permanent DL)",
    ],
    whereToApply:
      "Applications can be made online via the Sarathi Parivahan portal or in person at your nearest RTO.",
    steps: [
      "Apply for a Learner's License (LL) online via the Sarathi portal",
      "Pass the online Learner's License test",
      "Wait at least 30 days after receiving your LL",
      "Apply for the permanent Driving License online",
      "Book a slot for the driving test at your RTO",
      "Pass the practical driving test",
      "Receive your Driving License by post or download the digital copy",
    ],
    feesAndTime: {
      fee: "Learner's License: ~₹150. Permanent DL: ~₹200–500 depending on state and vehicle class.",
      time: "Learner's License: same day (after online test). Permanent DL: 7–15 days after passing the driving test.",
    },
    commonMistakes: [
      "Applying for permanent DL before completing the mandatory 30-day gap after LL",
      "Not practicing enough before the RTO driving test, leading to failure",
      "Incorrect vehicle class selected (e.g. applying for two-wheeler only when four-wheeler is also needed)",
      "Address mismatch between application and supporting documents",
    ],
    faqs: [
      {
        q: "What is the minimum age for a driving license in India?",
        a: "16 years for gearless two-wheelers (with parental consent), and 18 years for other vehicle categories.",
      },
      {
        q: "How long is a Driving License valid?",
        a: "Typically valid for 20 years or until the holder turns 50, whichever is earlier, after which renewal is required.",
      },
      {
        q: "Can I drive with just a Learner's License?",
        a: "Yes, but only under the supervision of a person holding a valid permanent license, and with an 'L' sign displayed on the vehicle.",
      },
    ],
    renewalProcess: {
      title: "Renewal Process",
      description:
        "A Driving License must be renewed before or within a grace period after expiry to remain valid for legal driving.",
      steps: [
        "Visit the Sarathi Parivahan portal and select 'Driving Licence Renewal'",
        "Fill in your existing DL details",
        "Upload required documents including a recent medical certificate (for applicants above 40)",
        "Pay the renewal fee online",
        "Visit the RTO if in-person verification is required",
        "Receive your renewed Driving License by post",
      ],
    },
    officialSite: "sarathi.parivahan.gov.in",
    videoId: "NqVPZwtbYIU",
    importantNotes: [
      "You must wait at least 30 days after getting your Learner's License before applying for a permanent DL.",
      "A Learner's License is valid for only 6 months, apply for your permanent DL within this window.",
      "Practice thoroughly before your RTO driving test; failing it means re-booking and waiting again.",
    ],
  },
};

export default trainingData;