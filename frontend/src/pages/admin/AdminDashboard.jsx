import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [caseId, setCaseId] = useState("");
  const [caseTitle, setCaseTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [advocateName, setAdvocateName] = useState("");
  const [courtName, setCourtName] = useState("");

  const [stageCaseId, setStageCaseId] = useState("");
  const [stage, setStage] = useState("Investigation");

  const [documentCaseId, setDocumentCaseId] = useState("");
  const [documentName, setDocumentName] = useState("");

  const [hearingCaseId, setHearingCaseId] = useState("");
  const [hearingDate, setHearingDate] = useState("");
  const [hearingPurpose, setHearingPurpose] = useState("");

  const [cases, setCases] = useState(() => {
    const saved = localStorage.getItem("cases");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases]);

  const stageCount = cases.reduce((counts, currentCase) => {
    counts[currentCase.stage] = (counts[currentCase.stage] || 0) + 1;
    return counts;
  }, {});

  function createCase() {
    const regex = /^[A-Z]{3}[0-9]+$/;
    const cleanClientEmail = clientEmail.trim().toLowerCase();

    if (
      !caseId ||
      !caseTitle ||
      !clientName ||
      !clientEmail ||
      !advocateName ||
      !courtName
    ) {
      alert("Fill all fields");
      return;
    }

    if (!regex.test(caseId)) {
      alert("Invalid ID (example: CIV101)");
      return;
    }

    if (cases.some((currentCase) => currentCase.id === caseId)) {
      alert("ID already exists");
      return;
    }

    const newCase = {
      id: caseId,
      title: caseTitle,
      client: clientName,
      clientEmail: cleanClientEmail,
      advocate: advocateName,
      court: courtName,
      stage: "Investigation",
      document: "None",
      hearing: "",
      purpose: "",
    };

    setCases([newCase, ...cases]);
    alert("Case Created");

    setCaseId("");
    setCaseTitle("");
    setClientName("");
    setClientEmail("");
    setAdvocateName("");
    setCourtName("");
  }

  function updateStage() {
    if (!stageCaseId) {
      alert("Enter a case ID");
      return;
    }

    if (!cases.some((currentCase) => currentCase.id === stageCaseId)) {
      alert("Case not found");
      return;
    }

    const updated = cases.map((currentCase) =>
      currentCase.id === stageCaseId ? { ...currentCase, stage } : currentCase
    );

    setCases(updated);
    alert("Stage Updated");
    setStageCaseId("");
  }

  function uploadDocument() {
    if (!documentCaseId || !documentName) {
      alert("Enter case ID and document name");
      return;
    }

    if (!cases.some((currentCase) => currentCase.id === documentCaseId)) {
      alert("Case not found");
      return;
    }

    const updated = cases.map((currentCase) =>
      currentCase.id === documentCaseId
        ? { ...currentCase, document: documentName }
        : currentCase
    );

    setCases(updated);
    alert("Document Uploaded");
    setDocumentCaseId("");
    setDocumentName("");
  }

  function scheduleHearing() {
    if (!hearingCaseId || !hearingDate || !hearingPurpose) {
      alert("Fill all hearing details");
      return;
    }

    if (!cases.some((currentCase) => currentCase.id === hearingCaseId)) {
      alert("Case not found");
      return;
    }

    const updated = cases.map((currentCase) =>
      currentCase.id === hearingCaseId
        ? { ...currentCase, hearing: hearingDate, purpose: hearingPurpose }
        : currentCase
    );

    setCases(updated);
    alert("Hearing Scheduled");
    setHearingCaseId("");
    setHearingDate("");
    setHearingPurpose("");
  }

  function deleteCase(id) {
    const updated = cases.filter((currentCase) => currentCase.id !== id);
    setCases(updated);
  }

  function handleLogout() {
    localStorage.removeItem("role");
    localStorage.removeItem("currentUser");
    navigate("/login");
  }

  return (
    <div className="admin-container">
      <main className="main-content">
        <section className="hero-card">
          <div>
            <span className="section-tag">Dashboard</span>
            <h1>Welcome, Admin</h1>
            <p>Keep legal operations organized with clear case updates and fast actions.</p>
          </div>
          <div className="hero-meta">
            <span>Investigation: {stageCount.Investigation || 0}</span>
            <span>Trial: {stageCount.Trial || 0}</span>
            <button type="button" className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <span>Total Cases</span>
            <strong>{cases.length}</strong>
          </article>
          <article className="stat-card">
            <span>Evidence Stage</span>
            <strong>{stageCount.Evidence || 0}</strong>
          </article>
          <article className="stat-card">
            <span>Hearings Planned</span>
            <strong>{cases.filter((currentCase) => currentCase.hearing).length}</strong>
          </article>
        </section>

        <section className="panel-grid">
          <div className="card">
            <div className="card-heading">
              <span className="section-tag">New Record</span>
              <h3>Create Case</h3>
            </div>

            <div className="form-grid">
              <input
                placeholder="Case ID"
                value={caseId}
                onChange={(e) => setCaseId(e.target.value.toUpperCase())}
              />
              <input
                placeholder="Case Title"
                value={caseTitle}
                onChange={(e) => setCaseTitle(e.target.value)}
              />
              <input
                placeholder="Client Name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
              <input
                placeholder="Client Email"
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
              />
              <input
                placeholder="Advocate Name"
                value={advocateName}
                onChange={(e) => setAdvocateName(e.target.value)}
              />
              <input
                placeholder="Court Name"
                value={courtName}
                onChange={(e) => setCourtName(e.target.value)}
                className="full-width"
              />
            </div>

            <button type="button" onClick={createCase}>
              Create Case
            </button>
          </div>

          <div className="card">
            <div className="card-heading">
              <span className="section-tag">Progress</span>
              <h3>Update Stage</h3>
            </div>

            <input
              placeholder="Case ID"
              value={stageCaseId}
              onChange={(e) => setStageCaseId(e.target.value.toUpperCase())}
            />

            <select value={stage} onChange={(e) => setStage(e.target.value)}>
              <option>Investigation</option>
              <option>Evidence</option>
              <option>Trial</option>
            </select>

            <button type="button" onClick={updateStage}>
              Update Stage
            </button>
          </div>

          <div className="card">
            <div className="card-heading">
              <span className="section-tag">Files</span>
              <h3>Upload Document</h3>
            </div>

            <input
              placeholder="Case ID"
              value={documentCaseId}
              onChange={(e) => setDocumentCaseId(e.target.value.toUpperCase())}
            />
            <input
              placeholder="Document Name"
              value={documentName}
              onChange={(e) => setDocumentName(e.target.value)}
            />

            <button type="button" onClick={uploadDocument}>
              Save Document
            </button>
          </div>

          <div className="card">
            <div className="card-heading">
              <span className="section-tag">Calendar</span>
              <h3>Schedule Hearing</h3>
            </div>

            <input
              placeholder="Case ID"
              value={hearingCaseId}
              onChange={(e) => setHearingCaseId(e.target.value.toUpperCase())}
            />
            <input
              type="date"
              value={hearingDate}
              onChange={(e) => setHearingDate(e.target.value)}
            />
            <input
              placeholder="Purpose"
              value={hearingPurpose}
              onChange={(e) => setHearingPurpose(e.target.value)}
            />

            <button type="button" onClick={scheduleHearing}>
              Schedule
            </button>
          </div>
        </section>

        <section className="card table-card">
          <div className="card-heading table-heading">
            <div>
              <span className="section-tag">Overview</span>
              <h3>All Cases</h3>
            </div>
            <p>{cases.length ? "Live case records" : "No cases added yet"}</p>
          </div>

          {cases.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Client</th>
                    <th>Client Email</th>
                    <th>Stage</th>
                    <th>Hearing</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((currentCase) => (
                    <tr key={currentCase.id}>
                      <td>{currentCase.id}</td>
                      <td>{currentCase.title}</td>
                      <td>{currentCase.client}</td>
                      <td>{currentCase.clientEmail || "Not added"}</td>
                      <td>
                        <span className="stage-pill">{currentCase.stage}</span>
                      </td>
                      <td>{currentCase.hearing || "Not scheduled"}</td>
                      <td>
                        <button
                          type="button"
                          className="danger-button"
                          onClick={() => deleteCase(currentCase.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <h4>No cases yet</h4>
              <p>Create the first case to start managing records from this dashboard.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
