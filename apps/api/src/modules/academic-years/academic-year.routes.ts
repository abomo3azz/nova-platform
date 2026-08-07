import { Router } from "express";

import { academicYearController } from "./academic-year.controller.js";
import { authMiddleware } from "../auth/auth.middleware.js";

export const academicYearRouter = Router();

academicYearRouter.use(authMiddleware);

academicYearRouter.get(
  "/",
  academicYearController.getAll
);

academicYearRouter.post(
  "/",
  academicYearController.create
);

academicYearRouter.put(
  "/:id",
  academicYearController.update
);

academicYearRouter.delete(
  "/:id",
  academicYearController.delete
);