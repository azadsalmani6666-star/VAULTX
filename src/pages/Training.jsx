import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import BackButton from "../components/BackButton";
import trainingData from "../data/trainingData";
import "../styles/Training.css";

function Training() {
  const navigate = useNavigate();

  const categories = Object.keys(trainingData);
  const [activeTab, setActiveTab] = useState(categories[0]);
  const [openFaq, setOpenFaq] = useState(null);

  const data = trainingData[activeTab];

  const openOfficialSite = () => {
    window.open("https://" + data.officialSite.split(" ")[0], "_blank");
  };

  const handleTabChange = (cat) => {
    setActiveTab(cat);
    setOpenFaq(null);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <DashboardNavbar />

      <div className="training-page">
        <div className="training-content">
          <BackButton />

          <div className="training-header">
            <h1>🎓 Document Training Center</h1>
            <p>
              Learn what documents you need and where to apply for Aadhaar,
              PAN, Passport, and Driving License.
            </p>
          </div>

          <div className="training-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={
                  "training-tab" + (activeTab === cat ? " active" : "")
                }
                onClick={() => handleTabChange(cat)}
              >
                {trainingData[cat].icon} {cat}
              </button>
            ))}
          </div>

          <div className="training-card">
            <h2>
              {data.icon} {activeTab}
            </h2>

            <p className="training-about">{data.about}</p>

            <div className="training-section-title">
              📋 Documents Required
            </div>
            <ul className="training-list">
              {data.documentsRequired.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>

            <div className="training-section-title">📍 Where to Apply</div>
            <p className="training-about" style={{ marginBottom: 0 }}>
              {data.whereToApply}
            </p>

            <div className="training-section-title">
              🧭 Step-by-Step Process
            </div>
            <ol className="training-steps">
              {data.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>

            {data.videoId && (
              <>
                <div className="training-section-title">
                  ▶️ Watch: Complete Process
                </div>
                <div className="training-video-wrapper">
                  <iframe
                    src={"https://www.youtube.com/embed/" + data.videoId}
                    title={activeTab + " tutorial"}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </>
            )}

            {data.importantNotes && (
              <>
                <div className="training-section-title">
                  📌 Important Notes
                </div>
                <ul className="training-list important-notes-list">
                  {data.importantNotes.map((note, i) => (
                    <li key={i}>{note}</li>
                  ))}
                </ul>
              </>
            )}

            {data.feesAndTime && (
              <>
                <div className="training-section-title">
                  💰 Fees & Processing Time
                </div>
                <div className="training-info-box">
                  <p>
                    <strong>Fee:</strong> {data.feesAndTime.fee}
                  </p>
                  <p>
                    <strong>Processing Time:</strong> {data.feesAndTime.time}
                  </p>
                </div>
              </>
            )}

            {data.commonMistakes && (
              <>
                <div className="training-section-title">
                  ⚠️ Common Mistakes to Avoid
                </div>
                <ul className="training-list warning-list">
                  {data.commonMistakes.map((mistake, i) => (
                    <li key={i}>{mistake}</li>
                  ))}
                </ul>
              </>
            )}

            {data.renewalProcess && (
              <>
                <div className="training-section-title">
                  🔄 {data.renewalProcess.title}
                </div>
                <p className="training-about">
                  {data.renewalProcess.description}
                </p>
                <ol className="training-steps">
                  {data.renewalProcess.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </>
            )}

            {data.faqs && (
              <>
                <div className="training-section-title">
                  ❓ Frequently Asked Questions
                </div>
                <div className="training-faq-list">
                  {data.faqs.map((faq, i) => (
                    <div key={i} className="faq-item">
                      <button
                        className="faq-question"
                        onClick={() => toggleFaq(i)}
                      >
                        <span>{faq.q}</span>
                        <span>{openFaq === i ? "−" : "+"}</span>
                      </button>
                      {openFaq === i && (
                        <div className="faq-answer">{faq.a}</div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            <button className="training-site-btn" onClick={openOfficialSite}>
              🌐 Visit Official Website
            </button>

            <div className="training-help-box">
              <div className="training-help-text">
                <h4>Still have a question?</h4>
                <p>Chat with VEXA AI for document-related help or anything else.</p>
              </div>
              <button
                className="training-vexa-btn"
                onClick={() => navigate("/vexa")}
              >
                🤖 Chat with VEXA
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Training;