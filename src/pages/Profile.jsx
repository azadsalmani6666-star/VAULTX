import { useEffect, useRef, useState } from "react";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { sendEmailVerification } from "firebase/auth";
import DashboardNavbar from "../components/DashboardNavbar";
import BackButton from "../components/BackButton";
import { getUserDocuments } from "../services/firestoreService";

import { uploadProfilePhoto } from "../services/profileStorage";
import { updateProfilePhoto } from "../services/userService";

import "../styles/Profile.css";

function Profile() {
  const user = auth.currentUser;

  const [profile, setProfile] = useState(null);
  const [isVerified, setIsVerified] = useState(user?.emailVerified || false);
  const [sendingVerification, setSendingVerification] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [docCount, setDocCount] = useState(0);
  const [storageMB, setStorageMB] = useState("0");

  const fileInputRef = useRef(null);

  const loadProfile = async () => {
    if (!user) return;

    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setProfile(docSnap.data());
    }
  };

  const loadStats = async () => {
    if (!user) return;

    const docs = await getUserDocuments(user.uid);
    setDocCount(docs.length);

    const totalSize = docs.reduce((sum, d) => sum + (d.size || 0), 0);
    setStorageMB((totalSize / (1024 * 1024)).toFixed(2));
  };

  useEffect(() => {
    loadProfile();
    loadStats();
  }, []);

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      const photoUrl = await uploadProfilePhoto(file);

      await updateProfilePhoto(user.uid, photoUrl);

      await loadProfile();

      alert("Profile Photo Updated Successfully");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleVerifyEmail = async () => {
    if (!user) return;

    setSendingVerification(true);

    try {
      await sendEmailVerification(user);
      setVerificationSent(true);
    } catch (error) {
      alert(error.message);
    } finally {
      setSendingVerification(false);
    }
  };

  const handleRefreshStatus = async () => {
    if (!user) return;

    await user.reload();
    setIsVerified(auth.currentUser.emailVerified);
  };

  return (
    <>
      <DashboardNavbar />

      <div className="profile-page">
        <div className="profile-content">
          <BackButton />

          <div className="profile-grid">
            {/* Main Profile Card */}
            <div className="profile-card">
              <div className="profile-image-wrapper">
                <img
                  src={
                    profile?.profileImage
                      ? profile.profileImage
                      : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  alt="Profile"
                  className="profile-image"
                />
                <button
                  className="change-photo-btn"
                  onClick={() => fileInputRef.current.click()}
                >
                  Change Photo
                </button>
              </div>

              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handlePhotoChange}
                style={{ display: "none" }}
              />

              <h2>{profile?.fullName || "VAULTX User"}</h2>
              <p className="profile-username">@{profile?.username}</p>
              <p className="profile-email">{profile?.email}</p>
            </div>

            {/* Stats Card */}
            <div className="profile-info-card">
              <h3 className="info-card-title">Overview</h3>

              <div className="profile-stats-row">
                <div className="profile-stat">
                  <span className="stat-value">{docCount}</span>
                  <span className="stat-label">Documents</span>
                </div>
                <div className="profile-stat">
                  <span className="stat-value">{storageMB} MB</span>
                  <span className="stat-label">Storage Used</span>
                </div>
                <div className="profile-stat">
                  <span className="stat-value">
                    {profile?.createdAt?.toDate
                      ? profile.createdAt.toDate().toLocaleDateString()
                      : "Today"}
                  </span>
                  <span className="stat-label">Member Since</span>
                </div>
              </div>
            </div>

            {/* Security Card */}
            <div className="profile-info-card">
              <h3 className="info-card-title">Security</h3>

              <div className="security-row">
                <div>
                  <p className="security-label">Email Verification</p>
                  <p className="security-sublabel">
                    Verify your email to secure your account
                  </p>
                </div>

                {isVerified ? (
                  <span className="status-badge verified">Verified</span>
                ) : verificationSent ? (
                  <button
                    className="security-action-btn"
                    onClick={handleRefreshStatus}
                  >
                    Refresh Status
                  </button>
                ) : (
                  <button
                    className="security-action-btn"
                    onClick={handleVerifyEmail}
                    disabled={sendingVerification}
                  >
                    {sendingVerification ? "Sending..." : "Verify Email"}
                  </button>
                )}
              </div>

              <div className="security-row">
                <div>
                  <p className="security-label">Account Status</p>
                  <p className="security-sublabel">
                    Your account is in good standing
                  </p>
                </div>
                <span className="status-badge verified">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;