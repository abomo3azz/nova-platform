import { useEffect, useState } from "react";

import { FormInput } from "../../../components/form/FormInput";
import { FormSelect } from "../../../components/form/FormSelect";
import { Button } from "../../../components/ui/Button";
import { Dialog } from "../../../components/ui/Dialog";

import { useAcademicYears } from "../hooks/useAcademicYears";
import { useCreateGrade } from "../hooks/useCreateGrade";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateGradeDialog({
  open,
  onOpenChange,
}: Props) {
  const academicYearsQuery =
    useAcademicYears();

  const createMutation =
    useCreateGrade();

  const [academicYearId, setAcademicYearId] =
    useState("");

  const [name, setName] =
    useState("");

  const [order, setOrder] =
    useState("1");

  const academicYears =
    academicYearsQuery.data ?? [];

  useEffect(() => {
    if (
      open &&
      !academicYearId &&
      academicYears.length > 0
    ) {
      const currentYear =
        academicYears.find(
          (year) => year.isCurrent,
        ) ?? academicYears[0];

      setAcademicYearId(
        currentYear?.id ?? "",
      );
    }
  }, [
    open,
    academicYearId,
    academicYears,
  ]);

  function resetForm() {
    setName("");
    setOrder("1");

    const currentYear =
      academicYears.find(
        (year) => year.isCurrent,
      ) ?? academicYears[0];

    setAcademicYearId(
      currentYear?.id ?? "",
    );
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const numericOrder = Number(order);

    if (
      !academicYearId ||
      !name.trim() ||
      !Number.isInteger(numericOrder) ||
      numericOrder < 1
    ) {
      return;
    }

    await createMutation.mutateAsync({
      academicYearId,
      name: name.trim(),
      order: numericOrder,
    });

    resetForm();
    onOpenChange(false);
  }

  function handleClose() {
    resetForm();
    onOpenChange(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: 480,
          maxWidth: "90vw",
          padding: 28,
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: 24,
          }}
        >
          Add Grade
        </h2>

        {academicYearsQuery.isLoading ? (
          <p>Loading academic years...</p>
        ) : academicYears.length === 0 ? (
          <div
            style={{
              padding: 16,
              borderRadius: 10,
              background: "#fff7ed",
              color: "#9a3412",
            }}
          >
            Create an academic year first.
          </div>
        ) : (
          <>
            <FormSelect
              label="Academic Year"
              value={academicYearId}
              onChange={setAcademicYearId}
              options={academicYears.map(
                (year) => ({
                  label: year.isCurrent
                    ? `${year.name} — Current`
                    : year.name,
                  value: year.id,
                }),
              )}
            />

            <FormInput
              label="Grade Name"
              value={name}
              onChange={setName}
              placeholder="Example: Grade 2"
              type="text"
            />

            <FormInput
              label="Order"
              value={order}
              onChange={setOrder}
              placeholder="1"
              type="number"
            />
          </>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
            marginTop: 26,
          }}
        >
          <Button
            type="button"
            onClick={handleClose}
            style={{
              background: "#e5e7eb",
              color: "#111827",
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={
              academicYears.length === 0 ||
              createMutation.isPending
            }
          >
            {createMutation.isPending
              ? "Creating..."
              : "Create Grade"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}