import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      style={{
        background: "rgba(255,255,255,0.12)",
        color: "white",
        border: "1px solid rgba(255,255,255,0.25)",
        padding: "10px 18px",
        borderRadius: "10px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "600",
        marginBottom: "20px",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      ← Back
    </button>
  );
}

export default BackButton;