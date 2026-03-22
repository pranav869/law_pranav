import "../../styles/MyCases.css";

function MyCases(props) {
  const currentCases = props.cases;
  const requestedCases = props.caseRequests;

  return (
    <div className="my-cases-page">
      <div className="my-cases-header">
        <h1>My Cases</h1>
        <p>Here you can see your running cases and requested cases.</p>
      </div>

      <div className="my-cases-section">
        <h2>Current Cases</h2>

        {currentCases.length === 0 ? (
          <p>No current cases found.</p>
        ) : (
          <table className="case-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Title</th>
                <th>Stage</th>
                <th>Hearing Date</th>
                <th>Documents</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {currentCases.map(function (singleCase) {
                return (
                  <tr key={singleCase.id}>
                    <td>{singleCase.id}</td>
                    <td>{singleCase.title}</td>
                    <td>{singleCase.stage}</td>
                    <td>{singleCase.hearing || singleCase.hearingDate || "Not scheduled"}</td>
                    <td>{singleCase.document ? singleCase.document : "None"}</td>
                    <td>{singleCase.status || "Active"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <div className="my-cases-section">
        <h2>Requested Cases</h2>

        {requestedCases.length === 0 ? (
          <p>No requested cases found.</p>
        ) : (
          <table className="case-table">
            <thead>
              <tr>
                <th>Admin Email</th>
                <th>Title</th>
                <th>Category</th>
                <th>Court</th>
                <th>Urgency</th>
                <th>Status</th>
                <th>Case ID</th>
              </tr>
            </thead>

            <tbody>
              {requestedCases.map(function (singleRequest) {
                return (
                  <tr key={singleRequest.id}>
                    <td>{singleRequest.adminEmail || "Not assigned"}</td>
                    <td>{singleRequest.title}</td>
                    <td>{singleRequest.category}</td>
                    <td>{singleRequest.court}</td>
                    <td>{singleRequest.urgency}</td>
                    <td>
                      {singleRequest.status === "Declined"
                        ? "Declined by admin"
                        : singleRequest.status}
                    </td>
                    <td>
                      {singleRequest.status === "Declined"
                        ? "Not created"
                        : singleRequest.assignedCaseId || "Awaiting approval"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MyCases;
