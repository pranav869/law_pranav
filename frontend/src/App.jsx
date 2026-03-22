import { BrowserRouter, Routes, Route } from "react-router-dom";
//we use react routing to prevent reloading
//BrowserRouter continuosly watches the urls 
//Routes holds all the Route  - each Route says if  URL is X should component Y
//Route is one rule

//importing components - ./ means start looking in the current folder
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import ClientDashboard from "./pages/client/ClientDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedFile";



function App() {
  return (
    //start listening to url changes
    // eg for first one if url is "/" should Login component
    // "/" is the url after the domain
    <BrowserRouter> 
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
         {/*if path is client dashboard then do what is said in element */}
          {/*pass it through ProtectedRoute which is in ProctedFile.jsx*/}
          {/* ClientDashboard/ is the child passed , anything inside components opening and closing tag is children*/}
        <Route
          path="/client/dashboard/*"
          element={
            <ProtectedRoute allowedRole="client">
              <ClientDashboard />
            </ProtectedRoute>
          }
        />

<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}
// above we are rendering no change in url
//only in navigation url changes
export default App; //allows main.jsx to render this 
