import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { getUserDocuments } from "../services/firestoreService";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const loadDocuments = async () => {
      if (!auth.currentUser) return;

      const data = await getUserDocuments(auth.currentUser.uid);

      data.sort((a, b) => {
        if (!a.uploadedAt || !b.uploadedAt) return 0;
        return b.uploadedAt.seconds - a.uploadedAt.seconds;
      });

      setDocuments(data);
    };

    loadDocuments();
  }, []);

  useEffect(() => {
    const loadProfile = async () => {
      if (!auth.currentUser) return;

      const docRef = doc(db, "users", auth.currentUser.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const fullName = docSnap.data().fullName || "";
        setUserName(fullName.split(" ")[0]);
      }
    };

    loadProfile();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const totalSize = documents.reduce((sum, doc) => sum + (doc.size || 0), 0);
  const storageMB = (totalSize / (1024 * 1024)).toFixed(2);

  const totalImages = documents.filter((doc) =>
    doc.type?.startsWith("image/")
  ).length;

  const totalPDFs = documents.filter(
    (doc) => doc.type === "application/pdf"
  ).length;

  const totalFavourite = documents.filter((doc) => doc.favorite).length;

  const totalCategories = new Set(documents.map((doc) => doc.category)).size;

  const recentUploads = documents.slice(0, 5);

  return (
    <div className="dashboard">
      <DashboardNavbar />

      <div className="dashboard-content">
        <h1>
          {getGreeting()}{userName ? `, ${userName}` : ""} 👋
        </h1>

        <p>Your Secure Digital Document Locker</p>

        <button className="upload-btn" onClick={() => navigate("/upload")}>
          Upload Document
        </button>

        <div className="training-banner" onClick={() => navigate("/training")}>
          <div className="training-banner-left">
            <div className="training-icon">🎓</div>
            <div>
              <div className="training-title-row">
                <h3>Document Training Center</h3>
                <span className="training-badge">NEW</span>
              </div>
              <p className="training-desc">
                Learn what documents you need & where to apply for Aadhaar,
                PAN, Passport & Driving License.
              </p>
            </div>
          </div>

          <div className="training-cta">Start Learning →</div>
        </div>

        <div className="dashboard-cards">
          <div className="card">
            <h3>Total Documents</h3>
            <h2>{documents.length}</h2>
          </div>

          <div className="card">
            <h3>Favourite</h3>
            <h2>{totalFavourite}</h2>
          </div>

          <div className="card">
            <h3>Categories</h3>
            <h2>{totalCategories}</h2>
          </div>

          <div className="card">
            <h3>Storage Used</h3>
            <h2>{storageMB} MB</h2>
          </div>

          <div className="card">
            <h3>Images</h3>
            <h2>{totalImages}</h2>
          </div>

          <div className="card">
            <h3>PDF Files</h3>
            <h2>{totalPDFs}</h2>
          </div>

          <div className="card" onClick={() => navigate("/documents")}>
            <h3>My Documents</h3>
            <h2>Open →</h2>
          </div>

          <div className="card" onClick={() => navigate("/profile")}>
            <h3>Profile</h3>
            <h2>Active</h2>
          </div>
        </div>

        <div className="recent-uploads">
          <h2>Recent Uploads</h2>

          {recentUploads.length === 0 ? (
            <p>No documents uploaded yet.</p>
          ) : (
            recentUploads.map((doc) => (
              <div key={doc.id} className="recent-upload-item">
                <span>
                  {doc.favorite ? "★ " : ""}
                  {doc.name}
                </span>
                <span>{doc.category || "Other"}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;