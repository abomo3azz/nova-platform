import { importStudents } from "./import.execute.js";
import { readExcel } from "./engine/excel.reader.js";
import fs from "node:fs/promises";
import type {
  Request,
  Response,
} from "express";
import { studentPlugin } from "./students/student.plugin.js";
import { getPlugin } from "./engine/plugin-registry.js";

import { importService } from "./import.service.js";

export const importController = {
  preview(
    req: Request,
    res: Response,
  ) {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "File is required.",
      });
    }


const entity = String(
  req.params.entity ?? "",
);

const plugin =
    getPlugin(entity);

    if (!plugin) {
  return res.status(404).json({
    success: false,
    message: `Unknown import entity: ${entity}`,
  });
}

const preview =
    importService.preview(
    file.path,
    plugin,
)

    return res.json({
      success: true,
      preview,
    });
  },

async executeImport(
  
  req: Request,
  res: Response,
) {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "File is required.",
      });
    }
    
    const preview =
  importService.preview(
    file.path,
    studentPlugin,
  );

    if (preview.errors.length > 0) {
      return res.status(400).json({
        success: false,
        message:
          "Validation failed.",
        errors: preview.errors,
      });
    }

    const organizationId =
  "7287cb4a-8c60-4544-ad80-e2e9260f5eaf";

const result =
  await importStudents(
    preview.mappedRows,
    organizationId,
  );
await fs.unlink(file.path);
    return res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error(error);
    if (req.file) {
  try {
    await fs.unlink(req.file.path);
  } catch {}
}
    return res.status(500).json({
      success: false,
      message: "Import failed.",
    });
  }
}
};