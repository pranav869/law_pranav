import React, { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Home from "./Home";
import Hearings from "./Hearings";
import Documents from "./Documents";
import CaseRequest from "./CaseRequest";
import MyCases from "./MyCases";
import "../../styles/clientdashboard.css";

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
    document: singleCase.document || "None"
  };
}

function normalizeCaseRequest(singleRequest, fallbackEmail) {
  const requestEmail = singleRequest.clientEmail
    ? singleRequest.clientEmail.trim().toLowerCase()
    : "";
  const adminEmail = singleRequest.adminEmail
    ? singleRequest.adminEmail.trim().toLowerCase()
    : "";

  return {
    ...singleRequest,
    clientEmail:
      requestEmail === "" || requestEmail === "client@gmail.com"
        ? fallbackEmail
        : requestEmail,
    adminEmail,
    status: singleRequest.status || "Pending",
    assignedCaseId: singleRequest.assignedCaseId || ""
  };
}

function normalizeCaseRequests(storedRequests, fallbackEmail) {
  return storedRequests.map((singleRequest) =>
    normalizeCaseRequest(singleRequest, fallbackEmail)
  );
}

function ClientDashboard() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const clientName =
    storedUser?.name ||
    localStorage.getItem("clientName") ||
    "Vishal Client";
  const clientEmail =
    storedUser?.email ||
    localStorage.getItem("loggedInClientEmail") ||
    "client@gmail.com";

  const cleanClientEmail = clientEmail.trim().toLowerCase();
  const cleanClientName = clientName.trim().toLowerCase();
  const [cases, setCases] = useState(() => readStoredItems("cases").map(normalizeCase));
  const [documents, setDocuments] = useState(() => readStoredItems("documents"));
  const [caseRequests, setCaseRequests] = useState(() =>
    normalizeCaseRequests(readStoredItems("caseRequests"), cleanClientEmail)
  );

  const myCases = cases.filter(function (singleCase) {
    const caseEmail = singleCase.clientEmail
      ? singleCase.clientEmail.trim().toLowerCase()
      : "";
    const caseClientName = singleCase.client
      ? singleCase.client.trim().toLowerCase()
      : "";

    if (caseEmail) {
      return caseEmail === cleanClientEmail;
    }

    return caseClientName !== "" && caseClientName === cleanClientName;
  });

  const myDocuments = documents.filter(function (singleDocument) {
    if (!singleDocument.clientEmail) {
      return true;
    }

    return singleDocument.clientEmail.trim().toLowerCase() === cleanClientEmail;
  });

  const myCaseRequests = caseRequests.filter(function (singleRequest) {
    if (!singleRequest.clientEmail) {
      return false;
    }

    return singleRequest.clientEmail.trim().toLowerCase() === cleanClientEmail;
  });

  useEffect(function () {
    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases]);

  useEffect(function () {
    localStorage.setItem("documents", JSON.stringify(documents));
  }, [documents]);

  useEffect(function () {
    localStorage.setItem("caseRequests", JSON.stringify(caseRequests));
  }, [caseRequests]);

  useEffect(
    function () {
      function syncStoredData(event) {
        if (!event || event.key === "cases") {
          setCases(readStoredItems("cases").map(normalizeCase));
        }

        if (!event || event.key === "documents") {
          setDocuments(readStoredItems("documents"));
        }

        if (!event || event.key === "caseRequests") {
          setCaseRequests(
            normalizeCaseRequests(readStoredItems("caseRequests"), cleanClientEmail)
          );
        }
      }

      window.addEventListener("storage", syncStoredData);

      return function cleanupStorageListener() {
        window.removeEventListener("storage", syncStoredData);
      };
    },
    [cleanClientEmail]
  );

  function handleLogout() {
    localStorage.removeItem("role");
    localStorage.removeItem("currentUser");
    navigate("/login");
  }

  return (
    <div className="dashboard">
      <Sidebar
        clientName={clientName}
        cases={myCases}
        documents={myDocuments}
        caseRequests={myCaseRequests}
        onLogout={handleLogout}
      />

      <div className="content">
        <Routes>
          <Route
            index
            element={
              <Home
                clientName={clientName}
                clientEmail={clientEmail}
                cases={myCases}
                caseRequests={myCaseRequests}
              />
            }
          />
          <Route
            path="my-cases"
            element={
              <MyCases
                cases={myCases}
                caseRequests={myCaseRequests}
                clientEmail={clientEmail}
              />
            }
          />
          <Route
            path="hearings"
            element={<Hearings cases={myCases} clientName={clientName} />}
          />
          <Route
            path="documents"
            element={
              <Documents
                cases={myCases}
                setCases={setCases}
                documents={myDocuments}
                setDocuments={setDocuments}
                clientName={clientName}
                clientEmail={clientEmail}
              />
            }
          />
          <Route
            path="case-request"
            element={
              <CaseRequest
                clientName={clientName}
                clientEmail={clientEmail}
                caseRequests={caseRequests}
                setCaseRequests={setCaseRequests}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default ClientDashboard;
