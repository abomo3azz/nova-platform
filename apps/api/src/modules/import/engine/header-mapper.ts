import { fuzzy } from "fast-fuzzy";

const aliases: Record<string, string[]> = {
  fullName: [
    "student name",
    "full name",
    "name",
    "student",
    "اسم الطالب",
    "الاسم",
    "اسم",
  ],

  studentCode: [
    "student id",
    "student code",
    "id",
    "code",
    "رقم الطالب",
    "الكود",
  ],

  fatherPhone: [
    "phone",
    "mobile",
    "guardian phone",
    "father phone",
    "رقم الهاتف",
    "الجوال",
  ],

  email: [
    "email",
    "e-mail",
    "البريد",
    "البريد الإلكتروني",
  ],

  grade: [
    "grade",
    "class grade",
    "الصف",
  ],

  classroom: [
    "class",
    "classes",
    "section",
    "classroom",
    "الفصل",
    "الشعبة",
  ],
};

function normalize(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ");
}

export function mapHeaders(
  headers: string[],
) {
  const mapping: Record<string, string> = {};

  for (const header of headers) {
    const value = normalize(header);

    let bestField = "";
    let bestScore = 0;

    for (const [field, list] of Object.entries(
      aliases,
    )) {
      for (const alias of list) {
        const score = fuzzy(
          value,
          normalize(alias),
        );

        if (score > bestScore) {
          bestScore = score;
          bestField = field;
        }
      }
    }

    if (bestScore >= 0.75) {
      mapping[header] = bestField;
    }
  }

  return mapping;
}