import { Router } from "express";

import { teacherController } from "./teacher.controller.js";

const router = Router();

router.get(
  "/",
  teacherController.getAll,
);

export default router;