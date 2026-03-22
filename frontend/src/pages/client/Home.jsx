import React, { useEffect, useState } from "react";
import "../../styles/home.css";

function Home(props) {
  const [upcomingCount, setUpcomingCount] = useState(0);
  const [message, setMessage] = useState("");
  const [nearestHearing, setNearestHearing] = useState(null);
  const [myCases, setMyCases] = useState([]);
  const [myRequests, setMyRequests] = useState([]);

  useEffect(
    function () {
      const filteredCases = props.cases;

      const filteredRequests = props.caseRequests.filter(function (singleRequest) {
        return singleRequest.clientEmail === props.clientEmail;
      });

      let count = 0;
      let nearestCase = null;

      filteredCases.forEach(function (singleCase) {
        const today = new Date();
        const hearingValue = singleCase.hearing || singleCase.hearingDate;

        if (!hearingValue) {
          return;
        }

        const hearingDate = new Date(hearingValue);
        const difference = hearingDate - today;
        const daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

        if (daysLeft >= 0 && daysLeft <= 7) {
          count = count + 1;
        }

        if (daysLeft >= 0) {
          if (nearestCase === null || hearingDate < new Date(nearestCase.hearingDate)) {
            nearestCase = singleCase;
          }
        }
      });

      setMyCases(filteredCases);
      setMyRequests(filteredRequests);
      setUpcomingCount(count);
      setNearestHearing(nearestCase);

      if (count > 0) {
        setMessage("You have hearings coming soon. Please check the hearings page.");
      } else {
        setMessage("All your case details are updated.");
      }
    },
    [props.cases, props.caseRequests, props.clientEmail]
  );

  return (
    <div className="client-home-page">
      <div className="client-home-header">
        <div>
          <h1>Welcome, {props.clientName}</h1>
          <p>Here you can see your case updates, next hearings and documents.</p>
        </div>
      </div>

      <div className="hearing-notification">
        <h3>Nearest Hearing Notification</h3>
        {nearestHearing ? (
          <p>
            Your nearest hearing is for <strong>{nearestHearing.title}</strong> on{" "}
            <strong>{nearestHearing.hearing || nearestHearing.hearingDate}</strong>.
          </p>
        ) : (
          <p>No upcoming hearing found.</p>
        )}
      </div>

      <div className="client-home-cards">
        <div className="client-stat-card">
          <h3>Total Cases</h3>
          <p>{myCases.length}</p>
        </div>

        <div className="client-stat-card">
          <h3>Upcoming Hearings</h3>
          <p>{upcomingCount}</p>
        </div>

        <div className="client-stat-card">
          <h3>Requested Cases</h3>
          <p>{myRequests.length}</p>
        </div>
      </div>

      <div className="client-status-box">
        <h3>Dashboard Message</h3>
        <p>{message}</p>
      </div>

      <div className="home-container">
        <h2>My Cases</h2>

        <table className="case-table">
          <thead>
            <tr>
              <th>Case ID</th>
              <th>Case Title</th>
              <th>Current Stage</th>
              <th>Next Hearing</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {myCases.map(function (singleCase) {
              return (
                <tr key={singleCase.id}>
                  <td>{singleCase.id}</td>
                  <td>{singleCase.title}</td>
                  <td>{singleCase.stage}</td>
                  <td>{singleCase.hearing || singleCase.hearingDate || "Not scheduled"}</td>
                  <td>{singleCase.status || "Active"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
