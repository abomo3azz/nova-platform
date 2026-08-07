import { Request, Response } from "express";

import { classroomService } from "./classroom.service.js";
import {
  createClassroomSchema,
  updateClassroomSchema,
} from "./classroom.schema.js";

export const classroomController = {
  async getAll(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const academicYearId =
      typeof req.query.academicYearId === "string"
        ? req.query.academicYearId
        : undefined;

    const gradeId =
      typeof req.query.gradeId === "string"
        ? req.query.gradeId
        : undefined;

    const classrooms =
      await classroomService.getAll(
        organizationId,
        academicYearId,
        gradeId,
      );

    res.json({
      success: true,
      data: classrooms,
    });
  },

  async create(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const body =
      createClassroomSchema.parse(req.body);

    const classroom =
      await classroomService.create(
        organizationId,
        body,
      );

    res.status(201).json({
      success: true,
      data: classroom,
    });
  },

  async update(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const id = String(req.params.id);

    const body =
      updateClassroomSchema.parse(req.body);

    const classroom =
      await classroomService.update(
        id,
        organizationId,
        body,
      );

    res.json({
      success: true,
      data: classroom,
    });
  },

  async delete(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const id = String(req.params.id);

    await classroomService.delete(
      id,
      organizationId,
    );

    res.json({
      success: true,
    });
  },
};