import "../Login.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
    } catch (error) {
      switch (error.code) {
        case "auth/invalid-email":
          alert("Invalid email address.");
          break;

        case "auth/user-not-found":
          alert("No account found with this email.");
          break;

        default:
          alert(error.message);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>VAULTX</h1>
        <p>Reset Your Password</p>

        {sent ? (
          <div className="reset-success">
            Password reset link sent! Check your email inbox (and spam
            folder) for instructions.
          </div>
        ) : (
          <>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleReset}>Send Reset Link</button>
          </>
        )}

        <p className="signup-text">
          <Link to="/login">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;