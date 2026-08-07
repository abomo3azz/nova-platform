import { Request, Response } from "express";

import { gradeService } from "./grade.service.js";

import { createGradeSchema } from "./grade.schema.js";

export const gradeController = {
  async getAll(req: Request, res: Response) {
    const grades = await gradeService.getAll(req.user!.organizationId);

    res.json({
      success: true,
      data: grades,
    });
  },

  async create(req: Request, res: Response) {
    const body = createGradeSchema.parse(req.body);

    const grade = await gradeService.create(req.user!.organizationId, body);

    res.status(201).json({
      success: true,
      data: grade,
    });
  },

  async update(req: Request, res: Response) {
  const id = String(req.params.id);
  

    if (!id) {
      return res.status(400).json({
        message: "Grade id is required",
      });
    }

    const body = createGradeSchema.parse(req.body);

const grade = await gradeService.update(
  id,
  req.user!.organizationId,
  body,
);
    res.json({
      success: true,
      data: grade,
    });
  },


  async delete(
  req: Request,
  res: Response,
) {
  const id = String(req.params.id);

  await gradeService.delete(
    id,
    req.user!.organizationId,
  );

  res.json({
    success: true,
  });
}
};


