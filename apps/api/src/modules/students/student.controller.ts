import { Request, Response } from "express";

import { studentService } from "./student.service.js";
import {
  createStudentSchema,
  updateStudentSchema,
} from "./student.schema.js";

export const studentController = {
  async getAll(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const search =
      typeof req.query.search === "string"
        ? req.query.search
        : undefined;

    const students =
      await studentService.getAll(
        organizationId,
        search
      );

    res.json({
      success: true,
      data: students,
    });
  },

  async create(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const body =
      createStudentSchema.parse(req.body);

    const student =
      await studentService.create(
        organizationId,
        body
      );

    res.status(201).json({
      success: true,
      data: student,
    });
  },

  async update(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const id = String(req.params.id);

    const body =
      updateStudentSchema.parse(req.body);

    const student =
      await studentService.update(
        id,
        organizationId,
        body
      );

    res.json({
      success: true,
      data: student,
    });
  },

  async delete(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const id = String(req.params.id);

    await studentService.delete(
      id,
      organizationId
    );

    res.json({
      success: true,
    });
  },
};