export interface CreateAcademicYearDto {
  name: string;
  startDate: Date;
  endDate: Date;
  isCurrent?: boolean;
}