import { useEffect } from "react";
import {
  Controller,
  useForm,
} from "react-hook-form";
import { toast } from "sonner";

import { Button } from "../../../components/ui/Button";
import { Dialog } from "../../../components/ui/Dialog";
import { Input } from "../../../components/ui/Input";

import { useAcademicYears } from "../hooks/useAcademicYears";
import { useClassrooms } from "../hooks/useClassrooms";
import { useCreateStudent } from "../hooks/useCreateStudent";
import { useGrades } from "../hooks/useGrades";
import { useUpdateStudent } from "../hooks/useUpdateStudent";

import type { Student } from "../types/student";

type Props = {
  open: boolean;
  onClose: () => void;
  student?: Student | null;

  draft?: {
    fullName?: string;
    grade?: string;
    classroom?: string;
    fatherPhone?: string;
  } | null;
};

type AcademicYearOption = {
  id: string;
  name: string;
  isCurrent?: boolean;
};

type GradeOption = {
  id: string;
  name: string;
  academicYearId: string;
};

type ClassroomOption = {
  id: string;
  name: string;
  academicYearId: string;
  gradeId: string;
};

type StudentForm = {
  academicYearId: string;
  gradeId: string;
  classroomId: string;

  studentCode: string;
  fullName: string;

  gender: string;
  dateOfBirth: string;

  parentName: string;
  fatherPhone: string;
  email: string;
  address: string;
};

const initialValues: StudentForm = {
  academicYearId: "",
  gradeId: "",
  classroomId: "",

  studentCode: "",
  fullName: "",

  gender: "",
  dateOfBirth: "",

  parentName: "",
  fatherPhone: "",
  email: "",
  address: "",
};

const selectStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #d1d5db",
  borderRadius: 8,
  background: "#fff",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
} as const;

const labelStyle = {
  display: "grid",
  gap: 7,
  color: "#334155",
  fontSize: 14,
  fontWeight: 600,
} as const;

const errorStyle = {
  margin: 0,
  color: "#dc2626",
  fontSize: 12,
  fontWeight: 400,
} as const;

export function StudentDialog({
  open,
  onClose,
  student = null,
  draft = null,
}: Props) {
  const isEditing = Boolean(student);

  const createStudentMutation =
    useCreateStudent();

  const updateStudentMutation =
    useUpdateStudent();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: {
      errors,
    },
  } = useForm<StudentForm>({
    defaultValues: initialValues,
  });

  const academicYearId =
    watch("academicYearId");

  const gradeId =
    watch("gradeId");

  const {
    data: academicYearsData = [],
    isLoading: academicYearsLoading,
  } = useAcademicYears();

  const {
    data: gradesData = [],
    isLoading: gradesLoading,
  } = useGrades(academicYearId);

  const {
    data: classroomsData = [],
    isLoading: classroomsLoading,
  } = useClassrooms(
    academicYearId,
    gradeId,
  );

  const academicYears =
    academicYearsData as AcademicYearOption[];

  const grades =
    gradesData as GradeOption[];

  const classrooms =
    classroomsData as ClassroomOption[];

  const isSaving =
    createStudentMutation.isPending ||
    updateStudentMutation.isPending;

  useEffect(() => {
    if (!open) {
      return;
    }

    if (student) {
      reset({
        academicYearId:
          student.academicYear.id,

        gradeId:
          student.grade.id,

        classroomId:
          student.classroom.id,

        studentCode:
          student.studentCode,

        fullName:
          student.fullName,

        gender:
          student.gender ?? "",

        dateOfBirth:
          student.dateOfBirth
            ? student.dateOfBirth.slice(0, 10)
            : "",

        parentName:
          student.parentName ?? "",

        fatherPhone:
          student.fatherPhone ?? "",

        email:
          student.email ?? "",

        address:
          student.address ?? "",
      });

      return;
    }

    if (draft) {
  reset({
    ...initialValues,

    fullName: draft.fullName ?? "",

    fatherPhone:
      draft.fatherPhone ?? "",
  });

  return;
}
    const currentAcademicYear =
      academicYears.find(
        (year) => year.isCurrent,
      );

    reset({
      ...initialValues,

      academicYearId:
        currentAcademicYear?.id ?? "",
    });
  }, [
  open,
  student,
  draft,
  academicYears,
  reset,
]);

  function handleClose() {
    reset(initialValues);
    onClose();
  }

  async function onSubmit(
    values: StudentForm,
  ) {
    const payload = {
      academicYearId:
        values.academicYearId,

      gradeId:
        values.gradeId,

      classroomId:
        values.classroomId,

      studentCode:
        values.studentCode.trim(),

      fullName:
        values.fullName.trim(),

      ...(values.gender && {
        gender: values.gender,
      }),

      ...(values.dateOfBirth && {
        dateOfBirth:
          values.dateOfBirth,
      }),

      ...(values.parentName.trim() && {
        parentName:
          values.parentName.trim(),
      }),

      ...(values.fatherPhone.trim() && {
        fatherPhone:
          values.fatherPhone.trim(),
      }),

      ...(values.email.trim() && {
        email:
          values.email.trim(),
      }),

      ...(values.address.trim() && {
        address:
          values.address.trim(),
      }),
    };

    try {
      if (student) {
        await updateStudentMutation.mutateAsync({
          id: student.id,
          data: payload,
        });

        toast.success(
          "Student updated successfully",
        );
      } else {
        await createStudentMutation.mutateAsync(
          payload,
        );

        toast.success(
          "Student created successfully",
        );
      }

      handleClose();
    } catch {
      toast.error(
        isEditing
          ? "Failed to update student"
          : "Failed to create student",
      );
    }
  }

  return (
    <Dialog
      open={open}
      title={
        isEditing
          ? "Edit Student"
          : "Add Student"
      }
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          handleClose();
        }
      }}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          width: 620,
          maxWidth: "90vw",
          maxHeight: "78vh",
          overflowY: "auto",
          padding: 24,
          display: "grid",
          gap: 18,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3, minmax(0, 1fr))",
            gap: 14,
          }}
        >
          <label style={labelStyle}>
            Academic Year

            <Controller
              name="academicYearId"
              control={control}
              rules={{
                required:
                  "Academic year is required",
              }}
              render={({ field }) => (
                <select
                  {...field}
                  disabled={
                    academicYearsLoading
                  }
                  style={selectStyle}
                  onChange={(event) => {
                    field.onChange(
                      event.target.value,
                    );

                    setValue(
                      "gradeId",
                      "",
                    );

                    setValue(
                      "classroomId",
                      "",
                    );
                  }}
                >
                  <option value="">
                    {academicYearsLoading
                      ? "Loading..."
                      : "Select academic year"}
                  </option>

                  {academicYears.map(
                    (year) => (
                      <option
                        key={year.id}
                        value={year.id}
                      >
                        {year.name}
                        {year.isCurrent
                          ? " — Current"
                          : ""}
                      </option>
                    ),
                  )}
                </select>
              )}
            />

            {errors.academicYearId && (
              <p style={errorStyle}>
                {
                  errors.academicYearId
                    .message
                }
              </p>
            )}
          </label>

          <label style={labelStyle}>
            Grade

            <Controller
              name="gradeId"
              control={control}
              rules={{
                required:
                  "Grade is required",
              }}
              render={({ field }) => (
                <select
                  {...field}
                  disabled={
                    !academicYearId ||
                    gradesLoading
                  }
                  style={selectStyle}
                  onChange={(event) => {
                    field.onChange(
                      event.target.value,
                    );

                    setValue(
                      "classroomId",
                      "",
                    );
                  }}
                >
                  <option value="">
                    {gradesLoading
                      ? "Loading..."
                      : "Select grade"}
                  </option>

                  {grades.map(
                    (grade) => (
                      <option
                        key={grade.id}
                        value={grade.id}
                      >
                        {grade.name}
                      </option>
                    ),
                  )}
                </select>
              )}
            />

            {errors.gradeId && (
              <p style={errorStyle}>
                {errors.gradeId.message}
              </p>
            )}
          </label>

          <label style={labelStyle}>
            Classroom

            <Controller
              name="classroomId"
              control={control}
              rules={{
                required:
                  "Classroom is required",
              }}
              render={({ field }) => (
                <select
                  {...field}
                  disabled={
                    !academicYearId ||
                    !gradeId ||
                    classroomsLoading
                  }
                  style={selectStyle}
                >
                  <option value="">
                    {classroomsLoading
                      ? "Loading..."
                      : "Select classroom"}
                  </option>

                  {classrooms.map(
                    (classroom) => (
                      <option
                        key={classroom.id}
                        value={classroom.id}
                      >
                        {classroom.name}
                      </option>
                    ),
                  )}
                </select>
              )}
            />

            {errors.classroomId && (
              <p style={errorStyle}>
                {
                  errors.classroomId
                    .message
                }
              </p>
            )}
          </label>
        </div>

        <div
          style={{
            height: 1,
            background: "#e5e7eb",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(2, minmax(0, 1fr))",
            gap: 14,
          }}
        >
          <label style={labelStyle}>
            Student Code

            <Controller
              name="studentCode"
              control={control}
              rules={{
                required:
                  "Student code is required",

                maxLength: {
                  value: 50,
                  message:
                    "Maximum 50 characters",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Example: ST-001"
                />
              )}
            />

            {errors.studentCode && (
              <p style={errorStyle}>
                {
                  errors.studentCode
                    .message
                }
              </p>
            )}
          </label>

          <label style={labelStyle}>
            Full Name

            <Controller
              name="fullName"
              control={control}
              rules={{
                required:
                  "Student name is required",

                minLength: {
                  value: 2,
                  message:
                    "Minimum 2 characters",
                },

                maxLength: {
                  value: 200,
                  message:
                    "Maximum 200 characters",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Student full name"
                />
              )}
            />

            {errors.fullName && (
              <p style={errorStyle}>
                {errors.fullName.message}
              </p>
            )}
          </label>

          <label style={labelStyle}>
            Gender

            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  style={selectStyle}
                >
                  <option value="">
                    Select gender
                  </option>

                  <option value="MALE">
                    Male
                  </option>

                  <option value="FEMALE">
                    Female
                  </option>
                </select>
              )}
            />
          </label>

          <label style={labelStyle}>
            Date of Birth

            <Controller
              name="dateOfBirth"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="date"
                />
              )}
            />
          </label>
        </div>

        <div
          style={{
            height: 1,
            background: "#e5e7eb",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(2, minmax(0, 1fr))",
            gap: 14,
          }}
        >
          <label style={labelStyle}>
            Parent Name

            <Controller
              name="parentName"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Parent or guardian name"
                />
              )}
            />
          </label>

          <label style={labelStyle}>
            Phone

            <Controller
              name="fatherPhone"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="+971..."
                />
              )}
            />
          </label>

          <label style={labelStyle}>
            Email

            <Controller
              name="email"
              control={control}
              rules={{
                pattern: {
                  value:
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message:
                    "Enter a valid email",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="email"
                  placeholder="parent@example.com"
                />
              )}
            />

            {errors.email && (
              <p style={errorStyle}>
                {errors.email.message}
              </p>
            )}
          </label>

          <label style={labelStyle}>
            Address

            <Controller
              name="address"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Student address"
                />
              )}
            />
          </label>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
            paddingTop: 8,
          }}
        >
          <Button
            type="button"
            onClick={handleClose}
            disabled={isSaving}
            style={{
              background: "#e5e7eb",
              color: "#111827",
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isSaving}
          >
            {isSaving
              ? "Saving..."
              : isEditing
                ? "Update Student"
                : "Save Student"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}