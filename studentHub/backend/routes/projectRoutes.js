import express from "express";
import { createProject, getProjects } from "../controllers/projectController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProjects);
router.post("/", verifyToken, createProject);

export default router;
