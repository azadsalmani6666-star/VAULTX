import { useState, useEffect, useRef } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import BackButton from "../components/BackButton";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import {
  subscribeToVexaMessages,
  sendVexaMessage,
  clearVexaMessages,
} from "../services/vexaService";
import { getVexaReply } from "../utils/vexaEngine";
import "../styles/Vexa.css";

const quickSuggestions = [
  "Documents required for PAN card?",
  "Aadhaar card fees?",
  "How to upload a document?",
  "How to create a folder?",
];

function Vexa() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [userName, setUserName] = useState("");
  const [isClearing, setIsClearing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);

  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!auth.currentUser) return;

    const unsubscribe = subscribeToVexaMessages(auth.currentUser.uid, (data) => {
      setMessages(data);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const loadUserName = async () => {
      if (!auth.currentUser) return;

      const docRef = doc(db, "users", auth.currentUser.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUserName(docSnap.data().fullName || "");
      }
    };

    loadUserName();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessage(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const toggleListening = () => {
    if (!voiceSupported || !recognitionRef.current) {
      alert("Voice input is not supported in this browser. Try Chrome.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setMessage("");
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const sendText = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || !auth.currentUser) return;

    const uid = auth.currentUser.uid;

    setMessage("");
    await sendVexaMessage(uid, "user", trimmed);

    setIsTyping(true);

    const reply = getVexaReply(trimmed);

    setTimeout(async () => {
      await sendVexaMessage(uid, "vexa", reply);
      setIsTyping(false);
    }, 700);
  };

  const handleSend = () => {
    sendText(message);
  };

  const handleSuggestionClick = (text) => {
    sendText(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const handleNewChat = async () => {
    if (!auth.currentUser) return;

    const confirmClear = window.confirm(
      "Start a new chat? This will clear your current conversation."
    );

    if (!confirmClear) return;

    setIsClearing(true);
    await clearVexaMessages(auth.currentUser.uid);
    setIsClearing(false);
  };

  return (
    <>
      <DashboardNavbar />

      <div className="vexa-page">
        <div className="vexa-back-wrapper">
          <BackButton />
        </div>

        <div className="vexa-chat-window">
          <div className="vexa-header">
            <div className="vexa-header-title">
              <div className="vexa-header-icon">
  <span className="vexa-logo-mark">V</span>
</div>
              <div>
                <h1>VEXA AI</h1>
                <p>Your Intelligent Digital Vault Assistant</p>
              </div>
            </div>

            <button
              className="vexa-new-chat-btn"
              onClick={handleNewChat}
              disabled={isClearing || messages.length === 0}
            >
              {isClearing ? "Clearing..." : "+ New Chat"}
            </button>
          </div>

          <div className="vexa-chat-body">
            <div className="vexa-welcome-msg">
              <div>Hello{userName ? " " + userName : ""}, welcome back!</div>
              <br />
              <div>
                I'm <strong>VEXA</strong>, your personal assistant for VAULTX.
              </div>
              <br />
              <div className="vexa-training-highlight">
                <span>🎓</span>
                <span>
                  <strong>New:</strong> Get complete guidance on Aadhaar, PAN
                  Card, Passport, and Driving License, including required
                  documents, fees, and the full application process.
                </span>
              </div>
              <br />
              <div>
                I can also help you upload, search, and organize your
                documents within VAULTX. Feel free to ask me anything, or tap
                the mic to speak!
              </div>
            </div>

            {messages.length === 0 && (
              <div className="vexa-suggestions">
                {quickSuggestions.map((text) => (
                  <button
                    key={text}
                    className="vexa-suggestion-btn"
                    onClick={() => handleSuggestionClick(text)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={"vexa-msg-row " + msg.sender}>
                <div className="vexa-bubble">{msg.text}</div>

                {msg.createdAt?.toDate && (
                  <span className="vexa-timestamp">
                    {msg.createdAt.toDate().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="vexa-typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <div className="vexa-input-row">
            <button
              className={"vexa-mic-btn" + (isListening ? " listening" : "")}
              onClick={toggleListening}
              title={isListening ? "Stop listening" : "Speak to VEXA"}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </button>

            <input
              type="text"
              className="vexa-input"
              value={message}
              placeholder={isListening ? "Listening..." : "Ask VEXA anything..."}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button className="vexa-send-btn" onClick={handleSend}>
              Send
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Vexa;