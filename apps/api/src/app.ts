import "dotenv/config";
console.log("DATABASE_URL =", process.env.DATABASE_URL);

import express from "express";
import cors from "cors";

import { authRouter } from "./modules/auth/auth.routes.js";
import { organizationRouter } from "./modules/organizations/organization.routes.js";
import { academicYearRouter } from "./modules/academic-years/academic-year.routes.js";
import { gradeRouter } from "./modules/grades/grade.routes.js";
import { studentRouter } from "./modules/students/student.routes.js";
import { classroomRouter } from "./modules/classrooms/classroom.routes.js";
import { aiRouter } from "./modules/ai/ai.routes.js";
import importRoutes from "./modules/import/import.routes.js";
import teacherRoutes
from "./modules/teachers/teacher.routes.js";

const app = express();

const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use(
  "/api/teachers",
  teacherRoutes,
);
app.get("/api/v1/health", (_, res) => {
  res.json({
    ok: true,
    service: "NOVA Core API",
    version: "1.0.0",
  });
});

app.use("/api/v1/organizations", organizationRouter);
app.use("/api/v1/auth", authRouter);

app.use(
  "/api/v1/academic-years",
  academicYearRouter
);


app.use(
  "/api/v1/grades",
  gradeRouter
);


app.use(
  "/api/v1/students",
  studentRouter,
);


app.use(
  "/api/v1/classrooms",
  classroomRouter,
);

app.use("/api/v1/ai", aiRouter);


app.use(
  "/api/import",
  importRoutes,
);

app.listen(PORT, () => {
  console.log(`🚀 NOVA API running on http://localhost:${PORT}`);


  
});