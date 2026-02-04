import React, { useState } from "react";
import Login from "./assets/components/Login";
import Signup from "./assets/components/Signup";
import Dashboard from "./assets/components/Dashboard";

const App = () => {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="app">
      {!user ? (
        showSignup ? (
          <Signup setShowSignup={setShowSignup} />
        ) : (
          <Login setUser={setUser} setShowSignup={setShowSignup} />
        )
      ) : (
        <Dashboard setUser={setUser} />
      )}
    </div>
  );
};

export default App;