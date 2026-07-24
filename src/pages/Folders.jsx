import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import BackButton from "../components/BackButton";
import { auth } from "../firebase/firebaseConfig";
import {
  createFolder,
  getFolders,
  deleteFolder,
} from "../services/folderService";
import { getDocumentsByFolder } from "../services/firestoreService";

import "../styles/Folders.css";

function Folders() {
  const navigate = useNavigate();

  const [folders, setFolders] = useState([]);
  const [folderName, setFolderName] = useState("");
  const [showCreateInput, setShowCreateInput] = useState(false);

  const loadFolders = async () => {
    const data = await getFolders(auth.currentUser.uid);

    const withCounts = await Promise.all(
      data.map(async (folder) => {
        try {
          const docs = await getDocumentsByFolder(
            auth.currentUser.uid,
            folder.id
          );
          return { ...folder, docCount: docs.length };
        } catch {
          return { ...folder, docCount: 0 };
        }
      })
    );

    setFolders(withCounts);
  };

  useEffect(() => {
    loadFolders();
  }, []);

  const handleCreate = async () => {
    if (!folderName.trim()) {
      alert("Enter Folder Name");
      return;
    }

    await createFolder(auth.currentUser.uid, folderName);

    setFolderName("");
    setShowCreateInput(false);
    loadFolders();
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this folder?"
    );

    if (!confirmDelete) return;

    await deleteFolder(id);
    loadFolders();
  };

  return (
    <>
      <DashboardNavbar />

      <div className="folders-page">
        <div className="folders-content">
          <BackButton />

          <div className="folders-header">
            <h1>My Folders</h1>
            <p>Organize your documents into folders.</p>
          </div>

          <div className="folders-grid">
            {showCreateInput ? (
              <div className="folder-card new-folder-input-card">
                <input
                  type="text"
                  autoFocus
                  placeholder="Folder name..."
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCreate();
                    if (e.key === "Escape") setShowCreateInput(false);
                  }}
                />
                <div className="new-folder-input-actions">
                  <button className="folder-confirm-btn" onClick={handleCreate}>
                    Create
                  </button>
                  <button
                    className="folder-cancel-btn"
                    onClick={() => {
                      setShowCreateInput(false);
                      setFolderName("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="folder-card create-folder-card"
                onClick={() => setShowCreateInput(true)}
              >
                <div className="create-folder-icon">+</div>
                <p>New Folder</p>
              </div>
            )}

            {folders.map((folder) => (
              <div
                key={folder.id}
                className="folder-card"
                onClick={() => navigate(`/folders/${folder.id}`)}
              >
                <button
                  className="folder-delete-icon-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(folder.id);
                  }}
                  title="Delete folder"
                >
                  ✕
                </button>

                <div className="folder-icon">
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                </div>

                <h3 className="folder-name">{folder.name}</h3>
                <p className="folder-count">
                  {folder.docCount} {folder.docCount === 1 ? "document" : "documents"}
                </p>
              </div>
            ))}
          </div>

          {folders.length === 0 && !showCreateInput && (
            <p className="folders-empty-text">
              No folders yet. Create your first one to get organized.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Folders;