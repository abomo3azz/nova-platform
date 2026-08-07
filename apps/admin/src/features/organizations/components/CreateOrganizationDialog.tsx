import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "../../../components/ui/Button";
import { FormDialog } from "../../../components/dialog/FormDialog";

import { useCreateOrganization } from "../hooks/useCreateOrganization";

import { OrganizationForm } from "./OrganizationForm";

import {
  CreateOrganizationSchema,
  type CreateOrganizationInput,
} from "../schema/createOrganization.schema";

export function CreateOrganizationDialog() {
  const [open, setOpen] = useState(false);

  const mutation = useCreateOrganization();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateOrganizationInput>({
    resolver: zodResolver(CreateOrganizationSchema),

    defaultValues: {
      nameAr: "",
      nameEn: "",
      slug: "",
      type: "SCHOOL",
      primaryColor: "#2563eb",
      secondaryColor: "#22c55e",
    },
  });

  const englishName = watch("nameEn");
  const slug = watch("slug");

  useEffect(() => {
    if (!slug && englishName) {
      setValue(
        "slug",
        englishName
          .toLowerCase()
          .trim()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "")
      );
    }
  }, [englishName, slug, setValue]);

  async function onSubmit(
    data: CreateOrganizationInput
  ) {
    await mutation.mutateAsync(data);

    reset();

    setOpen(false);
  }

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)}>
        + New Organization
      </Button>
    );
  }

  return (
    <FormDialog
      open={open}
      title="Create Organization"
      onOpenChange={setOpen}
      onSubmit={handleSubmit(onSubmit)}
      loading={mutation.isPending}
      loadingText="Creating..."
      submitText="Create Organization"
    >
      <OrganizationForm
        register={register}
        errors={errors}
        watch={watch}
        setValue={setValue}
      />
    </FormDialog>
  );
}