import React, { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Home from "./Home";
import Hearings from "./Hearings";
import Documents from "./Documents";
import CaseRequest from "./CaseRequest";
import MyCases from "./MyCases";
import "../../styles/clientdashboard.css";

function ClientDashboard() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  const [clientName, setClientName] = useState(function () {
    return (
      storedUser?.name ||
      localStorage.getItem("clientName") ||
      "Vishal Client"
    );
  });
  const [clientEmail, setClientEmail] = useState(function () {
    return (
      storedUser?.email ||
      localStorage.getItem("loggedInClientEmail") ||
      "client@gmail.com"
    );
  });
  const [cases, setCases] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [caseRequests, setCaseRequests] = useState([]);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  const cleanClientEmail = clientEmail.trim().toLowerCase();
  const cleanClientName = clientName.trim().toLowerCase();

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
    const latestUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    const storedName = latestUser?.name || localStorage.getItem("clientName");
    const storedEmail =
      latestUser?.email || localStorage.getItem("loggedInClientEmail");
    const storedCases = JSON.parse(localStorage.getItem("cases") || "[]");
    const storedDocuments = JSON.parse(localStorage.getItem("documents"));
    const storedRequests = JSON.parse(localStorage.getItem("caseRequests"));

    if (storedName) {
      setClientName(storedName);
    }

    if (storedEmail) {
      setClientEmail(storedEmail);
    }

    if (storedCases.length > 0) {
      const normalizedCases = storedCases.map(function (singleCase) {
        return {
          ...singleCase,
          client: singleCase.client || singleCase.clientName || "",
          clientEmail: singleCase.clientEmail
            ? singleCase.clientEmail.trim().toLowerCase()
            : "",
          hearing: singleCase.hearing || singleCase.hearingDate || "",
          document: singleCase.document || "None"
        };
      });

      setCases(normalizedCases);
      localStorage.setItem("cases", JSON.stringify(normalizedCases));
    } else {
      setCases([]);
      localStorage.setItem("cases", JSON.stringify([]));
    }

    if (storedDocuments && storedDocuments.length > 0) {
      setDocuments(storedDocuments);
    } else {
      setDocuments([]);
      localStorage.setItem("documents", JSON.stringify([]));
    }

    if (storedRequests && storedRequests.length > 0) {
      const updatedRequests = storedRequests.map(function (singleRequest) {
        const requestEmail = singleRequest.clientEmail
          ? singleRequest.clientEmail.trim().toLowerCase()
          : "";

        if (
          requestEmail === "" ||
          requestEmail === "client@gmail.com"
        ) {
          return {
            ...singleRequest,
            clientEmail: storedEmail ? storedEmail.trim().toLowerCase() : cleanClientEmail
          };
        }

        return {
          ...singleRequest,
          clientEmail: requestEmail
        };
      });

      setCaseRequests(updatedRequests);
      localStorage.setItem("caseRequests", JSON.stringify(updatedRequests));
    } else {
      localStorage.setItem("caseRequests", JSON.stringify([]));
    }

    setHasLoadedStorage(true);
  }, []);

  useEffect(function () {
    if (!hasLoadedStorage) {
      return;
    }

    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases, hasLoadedStorage]);

  useEffect(function () {
    if (!hasLoadedStorage) {
      return;
    }

    localStorage.setItem("documents", JSON.stringify(documents));
  }, [documents, hasLoadedStorage]);

  useEffect(function () {
    if (!hasLoadedStorage) {
      return;
    }

    localStorage.setItem("caseRequests", JSON.stringify(caseRequests));
  }, [caseRequests, hasLoadedStorage]);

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
