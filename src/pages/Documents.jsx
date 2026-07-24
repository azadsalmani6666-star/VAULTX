import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import BackButton from "../components/BackButton";
import { auth } from "../firebase/firebaseConfig";
import {
  getUserDocuments,
  deleteDocument,
  toggleFavorite,
} from "../services/firestoreService";

import "../styles/Documents.css";

function Documents() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const loadDocuments = async () => {
    const data = await getUserDocuments(auth.currentUser.uid);
    setDocuments(data);
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const handleDelete = async (id) => {
    await deleteDocument(id);
    loadDocuments();
  };

  const handleFavorite = async (id, currentStatus) => {
    await toggleFavorite(id, currentStatus);
    loadDocuments();
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || doc.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <DashboardNavbar />

      <div className="documents-page">

        <BackButton />

        <div className="documents-header">
          <h1>My Documents</h1>
          <p>Manage your uploaded documents.</p>
        </div>

        <div className="documents-toolbar">

          <input
            className="search-box"
            type="text"
            placeholder="Search Documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="category-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option>All</option>
            <option>Aadhaar</option>
            <option>PAN Card</option>
            <option>Passport</option>
            <option>Driving License</option>
            <option>Education</option>
            <option>Banking</option>
            <option>Medical</option>
            <option>Other</option>
          </select>

        </div>

        {filteredDocuments.length === 0 ? (
          <div className="document-card">
            <h3>No Documents Found</h3>
          </div>
        ) : (
          filteredDocuments.map((doc) => (
            <div key={doc.id} className="document-card">

              <div>

                <h3>{doc.name}</h3>

                <span className="document-category">
                  {doc.category || "Other"}
                </span>

                <p>
                  Size: {(doc.size / 1024).toFixed(2)} KB
                </p>

                <p>
                  {doc.uploadedAt?.toDate
                    ? doc.uploadedAt.toDate().toLocaleString()
                    : "Just Now"}
                </p>

              </div>

              <div className="document-actions">
                <button
                  className={"favorite-btn" + (doc.favorite ? " active" : "")}
                  title={doc.favorite ? "Remove from favourites" : "Add to favourites"}
                  onClick={() => handleFavorite(doc.id, doc.favorite)}
                >
                  {doc.favorite ? "★" : "☆"}
                </button>

                <button
                  className="open-btn"
                  onClick={() => navigate("/viewer/" + doc.id)}
                >
                  Open
                </button>

                <button
                  className="download-btn"
                  onClick={() => window.open(doc.fileUrl, "_blank")}
                >
                  Download
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(doc.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>
    </>
  );
}

export default Documents;