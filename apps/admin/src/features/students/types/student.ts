export interface Student {
  id: string;

  studentCode: string;

  fullName: string;

  gender?: string;

  dateOfBirth?: string;

  fatherName?: string;

  motherName?: string;

  parentName?: string;

  fatherPhone?: string;

  email?: string;

  address?: string;

  status: string;

  academicYear: {
    id: string;
    name: string;
  };

  grade: {
    id: string;
    name: string;
  };

  classroom: {
    id: string;
    name: string;
  };

  createdAt: string;

  updatedAt: string;
}