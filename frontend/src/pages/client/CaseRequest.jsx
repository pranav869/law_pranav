import { useState } from "react";
import "../../styles/CaseRequest.css";

function CaseRequest(props) {
  const [formData, setFormData] = useState({
    adminEmail: "",
    title: "",
    category: "",
    court: "",
    urgency: "",
    description: ""
  });
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      formData.adminEmail === "" ||
      formData.title === "" ||
      formData.category === "" ||
      formData.court === "" ||
      formData.urgency === "" ||
      formData.description === ""
    ) {
      setMessage("Please fill all fields");
      return;
    }

    const cleanAdminEmail = formData.adminEmail.trim().toLowerCase();

    if (!cleanAdminEmail.includes("@")) {
      setMessage("Enter a valid admin email");
      return;
    }

    const newRequest = {
      id: Date.now(),
      clientName: props.clientName,
      clientEmail: props.clientEmail.trim().toLowerCase(),
      adminEmail: cleanAdminEmail,
      title: formData.title,
      category: formData.category,
      court: formData.court,
      urgency: formData.urgency,
      description: formData.description,
      status: "Pending"
    };

    const updatedRequests = props.caseRequests.concat(newRequest);
    props.setCaseRequests(updatedRequests);
    localStorage.setItem("caseRequests", JSON.stringify(updatedRequests));

    setMessage("Case request submitted successfully");

    setFormData({
      adminEmail: "",
      title: "",
      category: "",
      court: "",
      urgency: "",
      description: ""
    });
  }

  return (
    <div className="case-request-page">
      <h1>Case Request</h1>
      <p>Fill this form to send a new case request to the admin.</p>

      <form className="case-form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="adminEmail"
          placeholder="Admin's Email"
          value={formData.adminEmail}
          onChange={handleChange}
        />
        <input
          type="text"
          name="title"
          placeholder="Case Title"
          value={formData.title}
          onChange={handleChange}
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option value="Civil">Civil</option>
          <option value="Criminal">Criminal</option>
          <option value="Family">Family</option>
          <option value="Corporate">Corporate</option>
        </select>

        <input
          type="text"
          name="court"
          placeholder="Court Name"
          value={formData.court}
          onChange={handleChange}
        />
      
        <select
          name="urgency"
          value={formData.urgency}
          onChange={handleChange}
        >
          <option value="">Select Urgency</option>
          <option value="Normal">Normal</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>

        <textarea
          name="description"
          placeholder="Describe the issue"
          value={formData.description}
          onChange={handleChange}
        />

        <button type="submit">Submit Request</button>
      </form>

      {message !== "" && <p className="form-message">{message}</p>}
    </div>
  );
}

export default CaseRequest;
