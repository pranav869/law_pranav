import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {  //children and allowed role comes when function is called from App.jsx
    
  const role = localStorage.getItem("role"); //role localstorage is defined and value is given in Login.jsx

  if (role !== allowedRole) {  //if allowed role which is given from function is not same as role,logout
    return <Navigate to="/login" />;
  }

  return children; //else return the allowed role page when allowedrole=role , eg allowedrole=client and role=client return <Client Dashboard/>
}

export default ProtectedRoute;
