import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

import FloatingVexa from "./FloatingVexa";
import "../styles/Dashboard.css";

function DashboardNavbar() {
  const navigate = useNavigate();

  const [profileImage, setProfileImage] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (!auth.currentUser) return;

      try {
        const docRef = doc(db, "users", auth.currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProfileImage(docSnap.data().profileImage || "");
        }
      } catch (err) {
        console.log(err);
      }
    };

    loadProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    navigate("/documents", { state: { searchTerm: searchValue.trim() } });
    setSearchValue("");
  };

  return (
    <>
      <nav className="navbar-premium">
        <div className="navbar-left">
          <h2 className="navbar-logo" onClick={() => navigate("/dashboard")}>
            VAULTX
          </h2>

          <div className="navbar-links">
            <Link to="/dashboard" className="navbar-link">Dashboard</Link>
            <Link to="/documents" className="navbar-link">Documents</Link>
            <Link to="/upload" className="navbar-link">Upload</Link>
            <Link to="/folders" className="navbar-link">Folders</Link>
            <Link to="/profile" className="navbar-link">Profile</Link>
          </div>
        </div>

        <div className="navbar-right">
          <form className="navbar-search" onSubmit={handleSearchSubmit}>
            <svg
              className="navbar-search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search documents..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </form>

          <div className="navbar-notification-wrapper">
            <button
              className="navbar-icon-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>

            {showNotifications && (
              <div className="navbar-notification-dropdown">
                <p>No new notifications</p>
              </div>
            )}
          </div>

          <img
            src={
              profileImage ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt="Profile"
            className="navbar-avatar"
            onClick={() => navigate("/profile")}
          />

          <button className="navbar-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <FloatingVexa />
    </>
  );
}

export default DashboardNavbar;