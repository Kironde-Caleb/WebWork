import express from "express";
import cors from "cors";
import { env } from "./config/env.js";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/projects", projectRoutes);

app.listen(env.APP_PORT, () => {
  console.log(`Server running on port http://localhost:${env.APP_PORT}`);
});
