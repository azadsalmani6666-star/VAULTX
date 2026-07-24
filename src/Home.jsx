import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <div className="home-page">
        <section className="hero-section">
          <span className="hero-badge">Secure. Simple. Smart.</span>

          <h1 className="hero-title">
            Your Documents, <span>Perfectly Organized</span>
          </h1>

          <p className="hero-subtitle">
            VAULTX is a secure digital locker for Aadhaar, PAN, Passport, and
            every important document — with an AI assistant that guides you
            through it all.
          </p>

          <div className="hero-cta-row">
            <Link to="/signup" className="hero-primary-btn">
              Get Started Free
            </Link>
            <Link to="/login" className="hero-secondary-btn">
              Login
            </Link>
          </div>
        </section>

        <section className="features-section">
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Storage</h3>
            <p>Your documents are encrypted and stored safely in the cloud.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📁</div>
            <h3>Smart Organization</h3>
            <p>Sort documents into folders and categories effortlessly.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Document Training</h3>
            <p>Learn how to apply for Aadhaar, PAN, Passport, and more.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>VEXA AI Assistant</h3>
            <p>Get instant answers about your documents, anytime.</p>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;