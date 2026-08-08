import type {
  Request,
  Response,
} from "express";

import { teacherService } from "./teacher.service.js";

export const teacherController = {

  async getAll(
    req: Request,
    res: Response,
  ) {

    const teachers =
      await teacherService.getAll();

    res.json({
      success: true,
      teachers,
    });

  },

};