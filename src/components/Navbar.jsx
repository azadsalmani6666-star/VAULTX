import { Link } from "react-router-dom";
import "../Home.css";

function Navbar() {
  return (
    <nav className="home-navbar">
      <h2 className="home-logo">VAULTX</h2>

      <div className="home-nav-links">
        <Link to="/login" className="home-nav-link">
          Login
        </Link>
        <Link to="/signup" className="home-signup-btn">
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;