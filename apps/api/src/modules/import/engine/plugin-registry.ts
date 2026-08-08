import type { ImportPlugin } from "./import-plugin.js";
import { studentPlugin } from "../students/student.plugin.js";
import { teacherPlugin } from "../teachers/teacher.plugin.js";
const plugins = new Map<string, ImportPlugin>();

plugins.set(
  studentPlugin.entity,
  studentPlugin,
);

plugins.set(
  teacherPlugin.entity,
  teacherPlugin,
);

export function getPlugin(
  entity: string,
) {
  return plugins.get(entity);
}