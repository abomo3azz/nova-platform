import { Request, Response } from "express";

import { academicYearService } from "./academic-year.service.js";
import {
  createAcademicYearSchema,
  updateAcademicYearSchema,
} from "./academic-year.schema.js";

export const academicYearController = {
  async getAll(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const years = await academicYearService.getAll(organizationId);

    res.json({
      success: true,
      data: years,
    });
  },

  async create(req: Request, res: Response) {
    const organizationId = req.user!.organizationId;

    const body = createAcademicYearSchema.parse(req.body);

    const year = await academicYearService.create(organizationId, body);

    res.status(201).json({
      success: true,
      data: year,
    });
  },

  async update(req: Request<{ id: string }>, res: Response) {
    const organizationId = req.user!.organizationId;

    const id = req.params.id;

    const body = updateAcademicYearSchema.parse(req.body);

    const year = await academicYearService.update(id, organizationId, body);

    res.json({
      success: true,
      data: year,
    });
  },

  async delete(req: Request<{ id: string }>, res: Response) {
    const organizationId = req.user!.organizationId;

    const id = req.params.id;

    await academicYearService.delete(id, organizationId);

    res.json({
      success: true,
    });
  },
};
