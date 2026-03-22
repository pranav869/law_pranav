// React library must be imported to use React features like components and hooks
import React from "react";

// useState is a React Hook.
// A Hook is a special function provided by React to add features to components.
// useState lets a component remember values (like email, password, role).
import { useState } from "react";

// useNavigate is provided by react-router-dom library.
// react-router-dom is used for navigation between pages in a React website.
// useNavigate allows us to change pages without refreshing the browser.
import { useNavigate } from "react-router-dom";

// Import the CSS file for styling the login page
import "../../styles/login.css";



// This function creates a React component called Login.
// A component is a reusable UI part of the application.
function Login() {

  // useState("") creates a state variable.

  // email → variable that stores the current email value
  // setEmail → function used to change the email value

  const emailState = useState("");
  const email = emailState[0];       // current email value
  const setEmail = emailState[1];    // function to update email


  // Same concept for password
  const passwordState = useState("");
  const password = passwordState[0];
  const setPassword = passwordState[1];


  // State variable for role (client or admin)
  const roleState = useState("");
  const role = roleState[0];
  const setRole = roleState[1];


  // useNavigate() returns a function used to move between pages
  var navigate = useNavigate();



  // This function runs when the form is submitted
  function handleLogin(event) {

    // Prevents the form from reloading the entire page
    event.preventDefault();


    // Check if any field is empty
    if (email === "" || password === "" || role === "") {

      // Show alert message
      alert("All fields are required");

      // Stop execution
      return;
    }


    // localStorage is a browser storage system
    // It allows saving data inside the user's browser.

    // Here we store the selected role
    var cleanEmail = email.trim().toLowerCase();
    var nameFromEmail = cleanEmail.split("@")[0];

    localStorage.setItem("role", role);
    localStorage.setItem("loggedInClientEmail", cleanEmail);
    localStorage.setItem("clientName", nameFromEmail);
    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        role: role,
        email: cleanEmail,
        name: nameFromEmail
      })
    );


    // Check role and redirect to correct dashboard
    if (role === "client") {

      // Navigate to client dashboard page
      navigate("/client/dashboard");

    } 
    else if (role === "admin") {

      // Navigate to admin dashboard page
      navigate("/admin/dashboard");

    }

  }



  // JSX is returned here
  // JSX looks like HTML but it is actually JavaScript syntax used by React
  return (

    // Main container for the page
    <div className="login-container">

      {/* Login card box */}
      <div className="login-box">

        {/* Page heading */}
        <h2>Login</h2>


        {/* Form element */}
        {/* onSubmit calls handleLogin when the button is pressed */}
        <form onSubmit={handleLogin}>


          {/* Email label */}
          <label>Email</label>


          {/* Email input field */}
          <input
            type="email"
            placeholder="Enter Email"
            value={email}

            // onChange runs whenever user types something
            onChange={function(event) {

              // event.target.value gives the typed text
              setEmail(event.target.value);

            }}
          />


          {/* Password label */}
          <label>Password</label>


          {/* Password input */}
          <input
            type="password"
            placeholder="Enter Password"
            value={password}

            onChange={function(event) {

              setPassword(event.target.value);

            }}
          />


          {/* Role label */}
          <label>Login As</label>


          {/* Dropdown menu */}
          <select
            value={role}

            onChange={function(event) {

              setRole(event.target.value);

            }}
          >

            <option value="">Select</option>

            <option value="client">Client</option>

            <option value="admin">Admin</option>

          </select>


          {/* Submit button */}
          <button type="submit">Login</button>


        </form>

      </div>

    </div>

  );

}


// Export the component so other files (like App.jsx) can use it
export default Login;
