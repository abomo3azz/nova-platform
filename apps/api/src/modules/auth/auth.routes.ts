import { Router } from "express";

import { authController } from "./auth.controller.js";

import { authMiddleware } from "./auth.middleware.js";

export const authRouter = Router();

authRouter.post(
  "/login",
  authController.login
);

authRouter.get(
  "/me",
  authMiddleware,
  authController.me
);

authRouter.post(
  "/logout",
  authController.logout
);