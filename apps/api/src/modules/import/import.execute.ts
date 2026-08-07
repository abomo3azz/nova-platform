import { prisma } from "../../lib/prisma.js";
import type { ImportRow } from "./engine/import.types.js";
import type {
  Importer,
} from "./engine/importer.js";

export const importStudents: Importer<ImportRow> =
async (
  rows,
  organizationId,
) => {
  let imported = 0;
  let skipped = 0;

  for (const row of rows) {
    const studentCode = String(row.studentCode ?? "").trim();
    console.log(row);
    console.log("Student Code =", studentCode);
    if (!studentCode) {
      skipped++;
      continue;
    }

    const exists = await prisma.student.findUnique({
      where: {
        studentCode,
      },
    });
    console.log("Exists:", exists);
    if (exists) {
      skipped++;
      continue;
    }

    // مؤقتاً هنستخدم أول Organization/AcademicYear/Grade/Classroom
    // بعدين هنربطهم بالـ Import Engine


    const academicYear = await prisma.academicYear.findFirst();

    const grade = await prisma.grade.findFirst();

    const classroom = await prisma.classroom.findFirst();

    if ( !academicYear || !grade || !classroom) {
      throw new Error(
        "Organization, Academic Year, Grade and Classroom must exist before importing students.",
      );
    }

    await prisma.student.create({
      data: {
      organizationId,
        academicYearId: academicYear.id,
        gradeId: grade.id,
        classroomId: classroom.id,

        studentCode,

        fullName: String(row.fullName ?? ""),
        fatherPhone: String(row.fatherPhone ?? ""),

        email: String(row.email ?? ""),

        status: "ACTIVE",
      },
    });

    imported++;
  }

return {
  imported,
  skipped,
};
};
