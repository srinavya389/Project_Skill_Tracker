import React, { useState } from "react";
import SkillForm from "./SkillForm";
import SkillList from "./SkillList";

const Dashboard = ({ setUser }) => {
  const [skills, setSkills] = useState(
    JSON.parse(localStorage.getItem("skills")) || []
  );

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className="dashboard">
      <h1>📊 Skill Tracker</h1>
      <button className="logout" onClick={logout}>
        Logout
      </button>

      <SkillForm skills={skills} setSkills={setSkills} />
      <SkillList skills={skills} />
    </div>
  );
};

export default Dashboard;