import pool from "../config/db.js";

export const createProject = async (req, res) => {
  const { title, description, technologies } = req.body;

  await pool.query(
    "INSERT INTO projects (title, description, technologies) VALUES (?, ?, ?)",
    [title, description, technologies]
  );

  res.json({ message: "Project created" });
};

export const getProjects = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM projects");
  res.json(rows);
};
