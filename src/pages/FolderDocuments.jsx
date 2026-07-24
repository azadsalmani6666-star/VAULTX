import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import { auth } from "../firebase/firebaseConfig";
import { getFolderById } from "../services/folderService";
import {
  getDocumentsByFolder,
  deleteDocument,
  toggleFavorite,
} from "../services/firestoreService";
import "../styles/FolderDocuments.css";

function FolderDocuments() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [folder, setFolder] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");

  const loadData = async () => {
    try {
      const folderData = await getFolderById(id);
      setFolder(folderData);
      const docs = await getDocumentsByFolder(auth.currentUser.uid, id);
      setDocuments(docs);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleDelete = async (docId) => {
    if (!window.confirm("Delete this document?")) return;
    await deleteDocument(docId);
    loadData();
  };

  const handleFavourite = async (docId, currentStatus) => {
    await toggleFavorite(docId, currentStatus);
    loadData();
  };

  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <DashboardNavbar />

      <div className="folderdocs-page">
        <button className="folderdocs-back-btn" onClick={() => navigate("/folders")}>
          Back to Folders
        </button>

        <h1 className="folderdocs-title">
          {folder ? folder.name : "Loading Folder..."}
        </h1>
        <p className="folderdocs-subtitle">
          Manage all documents inside this folder.
        </p>

        <input
          type="text"
          placeholder="Search documents..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="folderdocs-search"
        />

        {filteredDocuments.length === 0 && (
          <div className="folderdocs-empty">
            <h2>No Documents Found</h2>
            <p>Upload documents into this folder.</p>
          </div>
        )}

        <div className="folderdocs-grid">
          {filteredDocuments.map((document) => (
            <div key={document.id} className="folderdocs-card">
              <h2 className="folderdocs-card-name">{document.name}</h2>

              <p>
                <strong>Category:</strong> {document.category || "Other"}
              </p>
              <p>
                <strong>Type:</strong> {document.type}
              </p>
              <p>
                <strong>Size:</strong> {(document.size / 1024).toFixed(2)} KB
              </p>

              <div className="folderdocs-actions">
                <button
                  className="folderdocs-view-btn"
                  onClick={() => navigate("/viewer/" + document.id)}
                >
                  View
                </button>

                <button
                  className="folderdocs-download-btn"
                  onClick={() => window.open(document.fileUrl, "_blank")}
                >
                  Download
                </button>

                <button
                  className={
                    "folderdocs-fav-btn" + (document.favorite ? " active" : "")
                  }
                  onClick={() =>
                    handleFavourite(document.id, document.favorite)
                  }
                >
                  {document.favorite ? "Favourited" : "Favourite"}
                </button>

                <button
                  className="folderdocs-delete-btn"
                  onClick={() => handleDelete(document.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default FolderDocuments;