import { Router } from "express";

import { authMiddleware } from "../auth/auth.middleware.js";

import { gradeController } from "./grade.controller.js";

export const gradeRouter = Router();

gradeRouter.use(authMiddleware);

gradeRouter.get(
  "/",
  gradeController.getAll
);

gradeRouter.post(
  "/",
  gradeController.create
  
);

gradeRouter.put(
  "/:id",
  gradeController.update,
);

gradeRouter.delete(
  "/:id",
  gradeController.delete,
);