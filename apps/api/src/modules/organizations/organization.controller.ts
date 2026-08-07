import { Request, Response } from "express";
import { organizationService } from "./organization.service.js";
import { CreateOrganizationDto } from "./dto/create-organization.dto.js";


export const organizationController = {
async getAll(req: Request, res: Response) {
  const search =
    typeof req.query.search === "string"
      ? req.query.search
      : undefined;

  const organizations = await organizationService.getAll(search);

  res.json({
    success: true,
    data: organizations,
  });
},

  async create(req: Request, res: Response) {
    console.log("BODY =", req.body);
    const body = CreateOrganizationDto.parse(req.body);

    const organization = await organizationService.create(body);

    res.status(201).json({
      success: true,
      data: organization,
    });
  },

async delete(req: Request, res: Response) {
  const { id } = req.params;

  await organizationService.delete(id as string);

  res.json({
    success: true,
  });
},
  async update(req: Request, res: Response) {
const id = req.params.id as string;

  const body = CreateOrganizationDto.parse(req.body);

  const organization = await organizationService.update(
    id,
    body
  );

  res.json({
    success: true,
    data: organization,
  });
},
};
