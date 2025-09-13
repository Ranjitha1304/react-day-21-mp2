import React from "react";
import { useSelector } from "react-redux";
import Login from "./components/Login";
import Logout from "./components/Logout";
import Status from "./components/Status";

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Authentication App (Redux)</h1>
      <Status />
      {isAuthenticated ? <Logout /> : <Login />}
    </div>
  );
}

export default App;
