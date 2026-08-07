import { Router } from "express";

import multer from "multer";

import { importController } from "./import.controller.js";

const router = Router();

const upload = multer({
  dest: "uploads/",
});

router.post(
  "/preview",
  upload.single("file"),
  importController.preview,
);


router.post(
  "/students",
  upload.single("file"),
  importController.executeImport,
);
export default router;