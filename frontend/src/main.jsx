import React from "react"; // imports react library
import ReactDOM from "react-dom/client"; //reactdom connects reactdom to browserdom
import App from "./App"; //importing App.jsx

ReactDOM.createRoot(document.getElementById("root")).render( //where to render
  // strict mode to detect bugs
  //app is rendered in html div where id is root
  <React.StrictMode> 
    <App />
  </React.StrictMode>
);
