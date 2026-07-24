import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";
import DashboardNavbar from "../components/DashboardNavbar";
import "../styles/DocumentViewer.css";

function DocumentViewer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [documentData, setDocumentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDocument = async () => {
      try {
        const docRef = doc(db, "documents", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setDocumentData(docSnap.data());
        }
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    };

    loadDocument();
  }, [id]);

  if (loading) {
    return (
      <>
        <DashboardNavbar />
        <div className="viewer-status-page">Loading...</div>
      </>
    );
  }

  if (!documentData) {
    return (
      <>
        <DashboardNavbar />
        <div className="viewer-status-page">Document Not Found</div>
      </>
    );
  }

  const isImage = documentData.type?.startsWith("image/");
  const isPDF = documentData.type === "application/pdf";

  return (
    <>
      <DashboardNavbar />

      <div className="viewer-page">
        <div className="viewer-toolbar">
          <button className="viewer-back-btn" onClick={() => navigate("/documents")}>
            Back
          </button>

          <h2 className="viewer-title">{documentData.name}</h2>

          <div className="viewer-actions">
            <button
              className="viewer-open-btn"
              onClick={() => window.open(documentData.fileUrl, "_blank")}
            >
              Open Original
            </button>

            <button
              className="viewer-download-btn"
              onClick={() => window.open(documentData.fileUrl, "_blank")}
            >
              Download
            </button>
          </div>
        </div>

        <div className="viewer-preview-box">
          {isImage && (
            <img
              src={documentData.fileUrl}
              alt={documentData.name}
              className="viewer-image"
            />
          )}

          {isPDF && (
            <iframe
              title="PDF Viewer"
              src={documentData.fileUrl}
              className="viewer-pdf"
            />
          )}

          {!isImage && !isPDF && (
            <div className="viewer-no-preview">
              <h2>Preview Not Available</h2>
              <p>This file type cannot be previewed inside VAULTX.</p>
              <button
                className="viewer-open-btn"
                onClick={() => window.open(documentData.fileUrl, "_blank")}
              >
                Open File
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default DocumentViewer;