import { Request, Response } from "express";

import { authService } from "./auth.service.js";

export const authController = {
  async login(req: Request, res: Response) {
    try {
      const result = await authService.login(req.body);

      return res.json(result);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Login failed";

      return res.status(401).json({
        message,
      });
    }
  },

async me(req: Request, res: Response) {
const {
  password,
  ...user
} = req.user!;

return res.json({
  user,
});
},

  async logout(req: Request, res: Response) {
    return res.json({
      success: true,
    });
  },
};