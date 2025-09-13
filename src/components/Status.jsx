import React from "react";
import { useSelector } from "react-redux";

function Status() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <div>
      {isAuthenticated ? (
        <h3>✅ Logged in as {user}</h3>
      ) : (
        <h3>❌ Not Logged in</h3>
      )}
    </div>
  );
}

export default Status;
