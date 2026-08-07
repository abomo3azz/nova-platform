export type AcademicYear = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
};

export type Grade = {
  id: string;
  name: string;
  order: number;
  academicYearId: string;
  academicYear: AcademicYear;
};

export type CreateGradeInput = {
  academicYearId: string;
  name: string;
  order: number;
};