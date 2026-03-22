import { useState } from "react";
import "../../styles/Documents.css";

function Documents(props) {
  const [documentName, setDocumentName] = useState("");
  const [documentType, setDocumentType] = useState("");
  const [selectedCaseId, setSelectedCaseId] = useState("");
  const [activeTab, setActiveTab] = useState("upload");

  const myCases = props.cases.filter(function (singleCase) {
    if (singleCase.clientEmail) {
      return singleCase.clientEmail === props.clientEmail;
    }

    return true;
  });

  const myDocuments = props.documents.filter(function (documentItem) {
    if (documentItem.clientEmail) {
      return documentItem.clientEmail === props.clientEmail;
    }

    return true;
  });

  function handleAddDocument() {
    if (selectedCaseId === "" || documentName === "" || documentType === "") {
      alert("Please select case and enter document details");
      return;
    }

    const newDocument = {
      id: Date.now(),
      caseId: selectedCaseId,
      clientEmail: props.clientEmail,
      name: documentName,
      type: documentType,
      uploadDate: new Date().toISOString().split("T")[0],
      status: "Uploaded"
    };

    props.setDocuments(function (previousDocuments) {
      return [...previousDocuments, newDocument];
    });

    props.setCases(function (previousCases) {
      const updatedCases = [];

      for (let i = 0; i < previousCases.length; i++) {
        if (previousCases[i].id === selectedCaseId) {
          const oldDocument = previousCases[i].document;
          let newDocumentValue = documentName;

          if (oldDocument && oldDocument !== "None") {
            newDocumentValue = oldDocument + ", " + documentName;
          }

          updatedCases.push({
            ...previousCases[i],
            document: newDocumentValue
          });
        } else {
          updatedCases.push(previousCases[i]);
        }
      }

      return updatedCases;
    });

    setSelectedCaseId("");
    setDocumentName("");
    setDocumentType("");
    setActiveTab("view");
  }

  return (
    <div className="documents-page">
      <div className="documents-container">
        <h1>Documents</h1>
        <p>{props.clientName}, you can upload and view your case documents here.</p>

        <div className="document-tabs">
          <button
            className={activeTab === "upload" ? "document-tab active-tab" : "document-tab"}
            onClick={function () {
              setActiveTab("upload");
            }}
          >
            Upload Document
          </button>

          <button
            className={activeTab === "view" ? "document-tab active-tab" : "document-tab"}
            onClick={function () {
              setActiveTab("view");
            }}
          >
            View Documents
          </button>
        </div>

        {activeTab === "upload" && (
          <div className="document-panel">
            <div className="upload-box">
              <select
                value={selectedCaseId}
                onChange={function (event) {
                  setSelectedCaseId(event.target.value);
                }}
              >
                <option value="">Select Case</option>
                {myCases.map(function (singleCase) {
                  return (
                    <option key={singleCase.id} value={singleCase.id}>
                      {singleCase.id} - {singleCase.title}
                    </option>
                  );
                })}
              </select>

              <input
                type="text"
                placeholder="Enter document name"
                value={documentName}
                onChange={function (event) {
                  setDocumentName(event.target.value);
                }}
              />

              <input
                type="text"
                placeholder="Enter document type"
                value={documentType}
                onChange={function (event) {
                  setDocumentType(event.target.value);
                }}
              />

              <button className="upload-btn" onClick={handleAddDocument}>
                Add Document
              </button>
            </div>
          </div>
        )}

        {activeTab === "view" && (
          <div className="document-panel">
            <div className="doc-list">
              {myDocuments.length === 0 ? (
                <p className="empty-documents">No documents uploaded yet.</p>
              ) : (
                myDocuments.map(function (documentItem) {
                  return (
                    <div className="doc-item" key={documentItem.id}>
                      <p>
                        <strong>Case ID:</strong> {documentItem.caseId}
                      </p>
                      <p>
                        <strong>Name:</strong> {documentItem.name}
                      </p>
                      <p>
                        <strong>Type:</strong> {documentItem.type}
                      </p>
                      <p>
                        <strong>Upload Date:</strong> {documentItem.uploadDate}
                      </p>
                      <p>
                        <strong>Status:</strong> {documentItem.status}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Documents;
