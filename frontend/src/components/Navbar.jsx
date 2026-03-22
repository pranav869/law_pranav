import { useNavigate } from "react-router-dom";


function Navbar({ role }) {
    const navigate = useNavigate();

    //here role defines whether it is client or admin when a parent function is called
    //it is in curly brackets as it is a javascript variable
    function handleLogout() {
    localStorage.removeItem("role");
    navigate("/login");
    //loging out logic when logout button clicked
    //removing item role as it should remove client or admin role when logged out
  }

  return (

    <div style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
        
      
      <span>
        <b>Law Firm Case Management System</b>
      </span>

      <span style={{ float: "right" }}>
        {role === "admin" && <span>Admin</span>}
        {role === "client" && <span>Client</span>}
        &nbsp; | &nbsp;
        <button onClick={handleLogout}>Logout</button>
      </span>

    </div>
    //div creates a block where all text are elements are placed inside
    //span refers to each element
    //span is inline inside div
    //padding of div refers to the padding of the span elements
    /*

     {role === "admin" && <span>Admin</span>}
     if role is admin show admin

    {role === "client" && <span>Client</span>}
    if role is client show Client
    this is javascript code inside jsx hence curly braces
    you can only write js expressions inside jx not statemnts like if - else statements

    last we have logout button which will open login page without reloading
*/
  );
}

export default Navbar;
