import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";
import BackButton from "../components/BackButton";
import "../styles/Upload.css";

import { auth } from "../firebase/firebaseConfig";
import { addDocument } from "../services/firestoreService";
import { uploadFile } from "../services/supabaseStorage";
import { getFolders } from "../services/folderService";

function Upload() {
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("Other");
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const progressIntervalRef = useRef(null);

  useEffect(() => {
    const loadFolders = async () => {
      if (!auth.currentUser) return;

      const data = await getFolders(auth.currentUser.uid);
      setFolders(data);
    };

    loadFolders();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const startFakeProgress = () => {
    setProgress(0);

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 12;
      });
    }, 250);
  };

  const stopFakeProgress = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    setProgress(100);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a document.");
      return;
    }

    setIsUploading(true);
    startFakeProgress();

    try {
      const { fileName, fileUrl } = await uploadFile(file);

      const folder = folders.find((item) => item.id === selectedFolder);

      await addDocument({
        uid: auth.currentUser.uid,
        name: file.name,
        fileName,
        fileUrl,
        size: file.size,
        type: file.type,
        category,
        folderId: selectedFolder || "",
        folderName: folder ? folder.name : "No Folder",
      });

      stopFakeProgress();
      setUploadSuccess(true);

      setTimeout(() => {
        navigate("/documents");
      }, 1200);
    } catch (error) {
      stopFakeProgress();
      setIsUploading(false);
      console.error("Upload Error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="dashboard">
      <DashboardNavbar />

      <div className="upload-content">
        <BackButton />

        <div className="upload-container">
          <h1>Upload Document</h1>
          <p>Select a document to upload into your VAULTX account.</p>

          {uploadSuccess ? (
            <div className="upload-success">
              <div className="success-checkmark">
                <svg viewBox="0 0 52 52">
                  <circle cx="26" cy="26" r="25" fill="none" />
                  <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                </svg>
              </div>
              <h3>Upload Successful!</h3>
              <p>Redirecting to your documents...</p>
            </div>
          ) : (
            <>
              {!file ? (
                <div
                  className={"dropzone" + (isDragging ? " dragging" : "")}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current.click()}
                >
                  <div className="dropzone-icon">
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <p className="dropzone-title">
                    Drag & drop your file here
                  </p>
                  <p className="dropzone-subtitle">or click to browse</p>

                  <input
                    type="file"
                    ref={fileInputRef}
                    className="file-input-hidden"
                    onChange={handleFileChange}
                  />
                </div>
              ) : (
                <div className="file-preview">
                  <div className="file-preview-icon">📄</div>
                  <div className="file-preview-info">
                    <p className="file-preview-name">{file.name}</p>
                    <p className="file-preview-size">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                  {!isUploading && (
                    <button
                      className="file-remove-btn"
                      onClick={handleRemoveFile}
                    >
                      ✕
                    </button>
                  )}
                </div>
              )}

              {isUploading && (
                <div className="progress-wrapper">
                  <div className="progress-bar-track">
                    <div
                      className="progress-bar-fill"
                      style={{ width: Math.min(progress, 100) + "%" }}
                    ></div>
                  </div>
                  <span className="progress-label">
                    {Math.min(Math.round(progress), 100)}%
                  </span>
                </div>
              )}

              <select
                className="folder-select"
                value={selectedFolder}
                onChange={(e) => setSelectedFolder(e.target.value)}
                disabled={isUploading}
              >
                <option value="">No Folder</option>
                {folders.map((folder) => (
                  <option key={folder.id} value={folder.id}>
                    {folder.name}
                  </option>
                ))}
              </select>

              <select
                className="category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={isUploading}
              >
                <option value="Aadhaar">Aadhaar</option>
                <option value="PAN Card">PAN Card</option>
                <option value="Passport">Passport</option>
                <option value="Driving License">Driving License</option>
                <option value="Education">Education</option>
                <option value="Banking">Banking</option>
                <option value="Medical">Medical</option>
                <option value="Other">Other</option>
              </select>

              <button
                className="upload-button"
                onClick={handleUpload}
                disabled={isUploading || !file}
              >
                {isUploading ? "Uploading..." : "Upload Document"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Upload;