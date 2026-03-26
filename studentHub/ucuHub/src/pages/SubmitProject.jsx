import { useState } from "react";
import api from "../services/api";

function SubmitProject() {
  const [project, setProject] = useState({
    title: "",
    description: "",
    technologies: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/projects", project);
    alert("Project submitted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Project</h2>
      <input placeholder="Title" onChange={(e) => setProject({...project, title: e.target.value})} />
      <textarea placeholder="Description"
        onChange={(e) => setProject({...project, description: e.target.value})} />
      <input placeholder="Technologies"
        onChange={(e) => setProject({...project, technologies: e.target.value})} />
      <button>Submit</button>
    </form>
  );
}

export default SubmitProject;
