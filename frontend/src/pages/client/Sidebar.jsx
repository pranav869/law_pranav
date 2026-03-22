import { NavLink } from "react-router-dom";

function Sidebar(props) {
  return (
    <div className="sidebar">
      <div>
        <h2>Client Panel</h2>
        <p className="sidebar-client-name">{props.clientName}</p>
      </div>

      <div className="sidebar-links">
        <NavLink
          to="/client/dashboard"
          end
          className={function ({ isActive }) {
            return isActive ? "sidebar-link active-link" : "sidebar-link";
          }}
        >
          Home
        </NavLink>

        <NavLink
          to="/client/dashboard/hearings"
          className={function ({ isActive }) {
            return isActive ? "sidebar-link active-link" : "sidebar-link";
          }}
        >
          Hearings
        </NavLink>

        <NavLink
          to="/client/dashboard/my-cases"
          className={function ({ isActive }) {
            return isActive ? "sidebar-link active-link" : "sidebar-link";
          }}
        >
          My Cases
        </NavLink>

        <NavLink
          to="/client/dashboard/documents"
          className={function ({ isActive }) {
            return isActive ? "sidebar-link active-link" : "sidebar-link";
          }}
        >
          Documents
        </NavLink>

        <NavLink
          to="/client/dashboard/case-request"
          className={function ({ isActive }) {
            return isActive ? "sidebar-link active-link" : "sidebar-link";
          }}
        >
          Case Request
        </NavLink>
      </div>

      <div className="sidebar-summary">
        <p>Total Cases: {props.cases.length}</p>
        <p>Total Documents: {props.documents.length}</p>
        <p>Total Requests: {props.caseRequests.length}</p>
      </div>

      <button className="logout-btn" onClick={props.onLogout}>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
