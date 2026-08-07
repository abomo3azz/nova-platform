import { Router } from "express";

import { authMiddleware } from "../auth/auth.middleware.js";
import { classroomController } from "./classroom.controller.js";

export const classroomRouter = Router();

classroomRouter.use(authMiddleware);

classroomRouter.get(
  "/",
  classroomController.getAll,
);

classroomRouter.post(
  "/",
  classroomController.create,
);

classroomRouter.put(
  "/:id",
  classroomController.update,
);

classroomRouter.delete(
  "/:id",
  classroomController.delete,
);