import { Router } from "express";

import { authMiddleware } from "../auth/auth.middleware.js";

import { studentController } from "./student.controller.js";

export const studentRouter = Router();

studentRouter.use(authMiddleware);

studentRouter.get(
  "/",
  studentController.getAll,
);

studentRouter.post(
  "/",
  studentController.create,
);

studentRouter.put(
  "/:id",
  studentController.update,
);

studentRouter.delete(
  "/:id",
  studentController.delete,
);