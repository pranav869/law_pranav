import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/clientdashboard.css";
import "../../styles/home.css";
import "../../styles/admin.css";

function readStoredItems(storageKey) {
  try {
    const storedValue = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(storedValue) ? storedValue : [];
  } catch {
    return [];
  }
}

function normalizeCase(singleCase) {
  return {
    ...singleCase,
    client: singleCase.client || singleCase.clientName || "",
    clientEmail: singleCase.clientEmail
      ? singleCase.clientEmail.trim().toLowerCase()
      : "",
    hearing: singleCase.hearing || singleCase.hearingDate || "",
    document: singleCase.document || "None",
    status: singleCase.status || "Active"
  };
}

function normalizeCaseRequest(singleRequest) {
  return {
    ...singleRequest,
    clientName: singleRequest.clientName || singleRequest.client || "",
    clientEmail: singleRequest.clientEmail
      ? singleRequest.clientEmail.trim().toLowerCase()
      : "",
    adminEmail: singleRequest.adminEmail
      ? singleRequest.adminEmail.trim().toLowerCase()
      : "",
    status: singleRequest.status || "Pending",
    assignedCaseId: singleRequest.assignedCaseId || ""
  };
}

function getCasePrefix(category) {
  const prefixByCategory = {
    Civil: "CIV",
    Criminal: "CRM",
    Family: "FAM",
    Corporate: "COR"
  };

  return prefixByCategory[category] || "CAS";
}

function createCaseRecord({
  id,
  title,
  clientName,
  clientEmail,
  advocate,
  court,
  category = "",
  urgency = "",
  sourceRequestId = null
}) {
  return {
    id,
    title,
    client: clientName,
    clientEmail,
    advocate,
    court,
    category,
    urgency,
    stage: "Investigation",
    document: "None",
    hearing: "",
    purpose: "",
    status: "Active",
    sourceRequestId
  };
}

function buildGeneratedCaseId(category, existingCases) {
  const casePrefix = getCasePrefix(category);
  const highestExistingNumber = existingCases.reduce(function (currentHighest, currentCase) {
    if (!String(currentCase.id).startsWith(casePrefix)) {
      return currentHighest;
    }

    const currentNumber = Number.parseInt(String(currentCase.id).slice(3), 10);

    if (Number.isNaN(currentNumber)) {
      return currentHighest;
    }

    return Math.max(currentHighest, currentNumber);
  }, 100);

  return `${casePrefix}${highestExistingNumber + 1}`;
}

function AdminDashboard() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const adminEmail =
    storedUser?.email || localStorage.getItem("loggedInClientEmail") || "";
  const cleanAdminEmail = adminEmail.trim().toLowerCase();
  const adminName =
    storedUser?.name || cleanAdminEmail.split("@")[0] || "Admin";
  const [activeSection, setActiveSection] = useState("home");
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

  const [cases, setCases] = useState(() => readStoredItems("cases").map(normalizeCase));
  const [caseRequests, setCaseRequests] = useState(() =>
    readStoredItems("caseRequests").map(normalizeCaseRequest)
  );

  useEffect(() => {
    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases]);

  useEffect(() => {
    localStorage.setItem("caseRequests", JSON.stringify(caseRequests));
  }, [caseRequests]);

  useEffect(() => {
    function syncStoredData(event) {
      if (!event || event.key === "cases") {
        setCases(readStoredItems("cases").map(normalizeCase));
      }

      if (!event || event.key === "caseRequests") {
        setCaseRequests(readStoredItems("caseRequests").map(normalizeCaseRequest));
      }
    }

    window.addEventListener("storage", syncStoredData);

    return function cleanupStorageListener() {
      window.removeEventListener("storage", syncStoredData);
    };
  }, []);

  const adminRequests = caseRequests.filter(
    (singleRequest) =>
      singleRequest.adminEmail !== "" &&
      singleRequest.adminEmail === cleanAdminEmail
  );
  const pendingRequests = adminRequests.filter(
    (singleRequest) => singleRequest.status === "Pending"
  );
  const scheduledHearingsCount = cases.filter((currentCase) => currentCase.hearing).length;
  const savedDocumentsCount = cases.filter(
    (currentCase) => currentCase.document && currentCase.document !== "None"
  ).length;
  const requestBannerMessage =
    pendingRequests.length > 0
      ? `You have ${pendingRequests.length} client request${
          pendingRequests.length > 1 ? "s" : ""
        } waiting for review.`
      : "No pending client requests right now.";
  const dashboardMessage =
    pendingRequests.length > 0
      ? "Review new requests, approve eligible cases, and keep records updated."
      : "All assigned client requests are up to date.";

  function handleSidebarJump(sectionId) {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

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

    const newCase = createCaseRecord({
      id: caseId,
      title: caseTitle,
      clientName,
      clientEmail: cleanClientEmail,
      advocate: advocateName,
      court: courtName
    });

    setCases((previousCases) => [newCase, ...previousCases]);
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

  function acceptCaseRequest(requestId) {
    const requestToAccept = adminRequests.find((singleRequest) => singleRequest.id === requestId);

    if (!requestToAccept) {
      alert("Request not found");
      return;
    }

    if (requestToAccept.status !== "Pending") {
      alert("Only pending requests can be accepted");
      return;
    }

    const generatedCaseId = buildGeneratedCaseId(requestToAccept.category, cases);
    const acceptedCase = createCaseRecord({
      id: generatedCaseId,
      title: requestToAccept.title,
      clientName: requestToAccept.clientName,
      clientEmail: requestToAccept.clientEmail,
      advocate: "Not assigned",
      court: requestToAccept.court,
      category: requestToAccept.category,
      urgency: requestToAccept.urgency,
      sourceRequestId: requestToAccept.id
    });

    setCases((previousCases) => [acceptedCase, ...previousCases]);
    setCaseRequests((previousRequests) =>
      previousRequests.map((singleRequest) =>
        singleRequest.id === requestId
          ? {
              ...singleRequest,
              status: "Accepted",
              assignedCaseId: generatedCaseId
            }
          : singleRequest
      )
    );

    alert(`Request accepted. Case ${generatedCaseId} created.`);
  }

  function declineCaseRequest(requestId) {
    const requestToDecline = adminRequests.find((singleRequest) => singleRequest.id === requestId);

    if (!requestToDecline) {
      alert("Request not found");
      return;
    }

    if (requestToDecline.status !== "Pending") {
      alert("Only pending requests can be declined");
      return;
    }

    setCaseRequests((previousRequests) =>
      previousRequests.map((singleRequest) =>
        singleRequest.id === requestId
          ? {
              ...singleRequest,
              status: "Declined"
            }
          : singleRequest
      )
    );

    alert("Request declined");
  }

  function handleLogout() {
    localStorage.removeItem("role");
    localStorage.removeItem("currentUser");
    navigate("/login");
  }

  return (
    <div className="dashboard admin-dashboard-page">
      <aside className="sidebar admin-sidebar">
        <div>
          <h2>Admin Panel</h2>
          <p className="sidebar-client-name">{adminName}</p>
          <p className="admin-sidebar-email">{cleanAdminEmail || "admin email not set"}</p>
        </div>

        <div className="sidebar-links">
          <button
            type="button"
            className={`sidebar-link admin-sidebar-link ${
              activeSection === "home" ? "active-link" : ""
            }`}
            onClick={() => handleSidebarJump("home")}
          >
            Home
          </button>
          <button
            type="button"
            className={`sidebar-link admin-sidebar-link ${
              activeSection === "requests" ? "active-link" : ""
            }`}
            onClick={() => handleSidebarJump("requests")}
          >
            Requests
          </button>
          <button
            type="button"
            className={`sidebar-link admin-sidebar-link ${
              activeSection === "cases" ? "active-link" : ""
            }`}
            onClick={() => handleSidebarJump("cases")}
          >
            All Cases
          </button>
          <button
            type="button"
            className={`sidebar-link admin-sidebar-link ${
              activeSection === "actions" ? "active-link" : ""
            }`}
            onClick={() => handleSidebarJump("actions")}
          >
            Case Actions
          </button>
        </div>

        <div className="sidebar-summary">
          <p>Total Cases: {cases.length}</p>
          <p>Total Documents: {savedDocumentsCount}</p>
          <p>Total Requests: {adminRequests.length}</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="content">
        <div className="client-home-page">
          <section id="home" className="client-home-header">
            <div>
              <h1>Welcome, {adminName}</h1>
              <p>Here you can review client requests, manage case records, and plan hearings.</p>
            </div>
          </section>

          <section className="hearing-notification admin-notification">
            <h3>Pending Request Notification</h3>
            <p>{requestBannerMessage}</p>
          </section>

          <section className="client-home-cards">
            <article className="client-stat-card">
              <h3>Total Cases</h3>
              <p>{cases.length}</p>
            </article>
            <article className="client-stat-card">
              <h3>Hearings Planned</h3>
              <p>{scheduledHearingsCount}</p>
            </article>
            <article className="client-stat-card">
              <h3>Pending Requests</h3>
              <p>{pendingRequests.length}</p>
            </article>
          </section>

          <section className="client-status-box">
            <h3>Dashboard Message</h3>
            <p>{dashboardMessage}</p>
          </section>

          <section id="requests" className="home-container">
            <h2>Client Requests</h2>
            {adminRequests.length ? (
              <div className="admin-table-scroll">
                <table className="case-table">
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>Request</th>
                      <th>Category</th>
                      <th>Court</th>
                      <th>Urgency</th>
                      <th>Status</th>
                      <th>Case ID</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminRequests.map((singleRequest) => (
                      <tr key={singleRequest.id}>
                        <td>
                          <div className="request-client-cell">
                            <strong>{singleRequest.clientName || "Unknown client"}</strong>
                            <span>{singleRequest.clientEmail || "No email provided"}</span>
                          </div>
                        </td>
                        <td>
                          <div className="request-title-cell">
                            <strong>{singleRequest.title}</strong>
                            <p>{singleRequest.description}</p>
                          </div>
                        </td>
                        <td>{singleRequest.category}</td>
                        <td>{singleRequest.court}</td>
                        <td>{singleRequest.urgency}</td>
                        <td>
                          <span
                            className={`status-pill ${singleRequest.status.toLowerCase()}`}
                          >
                            {singleRequest.status}
                          </span>
                        </td>
                        <td>{singleRequest.assignedCaseId || "Awaiting approval"}</td>
                        <td className="admin-table-actions">
                          {singleRequest.status === "Pending" ? (
                            <div className="request-action-group">
                              <button
                                type="button"
                                className="success-button"
                                onClick={() => acceptCaseRequest(singleRequest.id)}
                              >
                                Accept
                              </button>
                              <button
                                type="button"
                                className="danger-button"
                                onClick={() => declineCaseRequest(singleRequest.id)}
                              >
                                Decline
                              </button>
                            </div>
                          ) : (
                            <span className="request-action-label">
                              {singleRequest.status === "Accepted"
                                ? "Case created"
                                : "Request closed"}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="admin-empty-state">
                <h4>No requests yet</h4>
                <p>Requests sent to this admin email will appear here for approval.</p>
              </div>
            )}
          </section>

          <section id="cases" className="home-container">
            <h2>All Cases</h2>
            {cases.length ? (
              <div className="admin-table-scroll">
                <table className="case-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Client</th>
                      <th>Client Email</th>
                      <th>Stage</th>
                      <th>Next Hearing</th>
                      <th>Status</th>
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
                        <td>{currentCase.status || "Active"}</td>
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
              <div className="admin-empty-state">
                <h4>No cases yet</h4>
                <p>Create the first case to start managing records from this dashboard.</p>
              </div>
            )}
          </section>

          <section id="actions" className="home-container">
            <h2>Case Actions</h2>
            <div className="admin-action-grid">
              <article className="client-stat-card admin-action-card">
                <h3>Create Case</h3>
                <div className="admin-form-stack">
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
                  />
                  <button type="button" onClick={createCase}>
                    Create Case
                  </button>
                </div>
              </article>

              <article className="client-stat-card admin-action-card">
                <h3>Update Stage</h3>
                <div className="admin-form-stack">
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
              </article>

              <article className="client-stat-card admin-action-card">
                <h3>Upload Document</h3>
                <div className="admin-form-stack">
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
              </article>

              <article className="client-stat-card admin-action-card">
                <h3>Schedule Hearing</h3>
                <div className="admin-form-stack">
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
                    Schedule Hearing
                  </button>
                </div>
              </article>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
