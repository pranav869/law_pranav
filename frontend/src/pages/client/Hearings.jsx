import "../../styles/Hearings.css";

function Hearings(props) {
  const hearingList = props.cases
    .filter(function (singleCase) {
      return singleCase.hearing || singleCase.hearingDate;
    })
    .map(function (singleCase) {
      const hearingDateValue = singleCase.hearing || singleCase.hearingDate;
      const hearingDate = new Date(hearingDateValue);
      const today = new Date();
      const difference = hearingDate - today;
      const daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

      return {
        caseId: singleCase.id,
        title: singleCase.title,
        hearingDate: hearingDateValue,
        stage: singleCase.stage,
        court: singleCase.court,
        advocate: singleCase.advocate,
        daysLeft: daysLeft
      };
    });

  return (
    <div className="hearings-page">
      <div className="hearings-top">
        <h1>Hearing Details</h1>
        <p>{props.clientName}, these are your upcoming case hearing details.</p>
      </div>

      <div className="hearings-container">
        {hearingList.map(function (hearing) {
          return (
            <div className="hearing-card" key={hearing.caseId}>
              <h3>{hearing.title}</h3>
              <p>
                <strong>Case ID:</strong> {hearing.caseId}
              </p>
              <p>
                <strong>Stage:</strong> {hearing.stage}
              </p>
              <p>
                <strong>Court:</strong> {hearing.court}
              </p>
              <p>
                <strong>Advocate:</strong> {hearing.advocate}
              </p>
              <p className="hearing-date">Next Hearing: {hearing.hearingDate}</p>
              <p>
                {hearing.daysLeft >= 0
                  ? hearing.daysLeft + " day(s) left"
                  : "Hearing date has passed"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Hearings;
