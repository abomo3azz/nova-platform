import { Router } from "express";
import { organizationController } from "./organization.controller.js";

export const organizationRouter = Router();

organizationRouter.get("/", organizationController.getAll);

organizationRouter.post("/", organizationController.create);

organizationRouter.patch(
  "/:id",
  organizationController.update

  

);

organizationRouter.delete(
  "/:id",
  organizationController.delete
);