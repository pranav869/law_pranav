// Import Link component from react-router-dom
// Link is used for navigation between pages without reloading the browser
import { Link } from "react-router-dom";

// Import CSS file to apply styles to this page
// "../../" means go up two folders then go into styles
import "../styles/home.css";

function Home() {

  // The component returns JSX (HTML-like structure)
  return (

    // Main container that holds everything on the page
    // className connects this element to CSS styles in home.css
    <div className="home-container">

      {/* Main title shown on the homepage */}
      {/* className applies font size and spacing */}
      <h2 className="home-title">
        Welcome to the Law Firm Case Management System
      </h2>

      {/* Description explaining what the system does */}
      <p className="home-text">
        This system helps clients track their cases,
        hearings, and documents online.
      </p>

      {/* 
        Link is used instead of <a> tag.

        It changes the route to "/login" without refreshing the page.

        When the user clicks the button:
        URL becomes /login
        React Router loads Login.jsx
      */}
      <Link to="/login">

        {/* Button the user clicks to go to the login page */}
        <button className="home-button">
          Login
        </button>

      </Link>

    </div>
  );
}

// Export the component so App.jsx can use it in routing
export default Home;