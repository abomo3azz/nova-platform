import { Router } from "express";

import * as controller from "./ai.controller.js";

export const aiRouter = Router();

aiRouter.post(
  "/chat",
  controller.chat,
);