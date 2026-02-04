import React from "react";

const SkillList = ({ skills }) => {
  return (
    <div className="skill-list">
      {skills.map((skill, index) => (
        <div key={index} className="skill-card">
          <h3>{skill.name}</h3>
          <div className="progress-bar">
            <div style={{ width: `${skill.progress}%` }}></div>
          </div>
          <p>{skill.progress}% Completed</p>
        </div>
      ))}
    </div>
  );
};

export default SkillList;