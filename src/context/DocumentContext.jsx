import { createContext, useState } from "react";

export const DocumentContext = createContext();

export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState([]);

  const addDocument = (file) => {
    setDocuments((prev) => [...prev, file]);
  };

  const deleteDocument = (index) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <DocumentContext.Provider
      value={{
        documents,
        addDocument,
        deleteDocument,
      }}
    >
      {children}
    </DocumentContext.Provider>
  );
}