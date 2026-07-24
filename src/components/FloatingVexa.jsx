import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Vexa.css";

function FloatingVexa() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/vexa") {
    return null;
  }

  return (
    <button
      className="vexa-float-btn"
      onClick={() => navigate("/vexa")}
      aria-label="Open VEXA AI"
    >
      <div className="vexa-float-icon">
        <span className="vexa-logo-mark">V</span>
      </div>

      <div className="vexa-float-text">
        <span className="vexa-float-title">VEXA</span>
        <span className="vexa-float-subtitle">AI Assistant</span>
      </div>

      <div className="vexa-float-arrow">↗</div>
    </button>
  );
}

export default FloatingVexa;