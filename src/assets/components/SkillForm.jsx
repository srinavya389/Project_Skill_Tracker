import React, { useState } from "react";

const SkillForm = ({ skills, setSkills }) => {
  const [skillName, setSkillName] = useState("");
  const [progress, setProgress] = useState("");

  const addSkill = (e) => {
    e.preventDefault();

    const newSkill = {
      name: skillName,
      progress: progress,
    };

    const updatedSkills = [...skills, newSkill];
    setSkills(updatedSkills);
    localStorage.setItem("skills", JSON.stringify(updatedSkills));

    setSkillName("");
    setProgress("");
  };

  return (
    <form className="skill-form" onSubmit={addSkill}>
      <input
        placeholder="Skill / Project Name"
        value={skillName}
        onChange={(e) => setSkillName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Completion %"
        value={progress}
        onChange={(e) => setProgress(e.target.value)}
        required
      />
      <button type="submit">Add Skill</button>
    </form>
  );
};

export default SkillForm;