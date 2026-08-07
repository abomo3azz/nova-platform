import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { FormDialog } from "../../../components/dialog/FormDialog";

import { OrganizationForm } from "./OrganizationForm";

import { useUpdateOrganization } from "../hooks/useUpdateOrganization";

import {
  CreateOrganizationSchema,
  type CreateOrganizationInput,
} from "../schema/createOrganization.schema";

type Organization = {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  type: "SCHOOL" | "COMPANY";
  primaryColor: string;
  secondaryColor: string;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization: Organization | null;
};

export function EditOrganizationDialog({
  open,
  onOpenChange,
  organization,
}: Props) {
  const mutation = useUpdateOrganization();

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

  useEffect(() => {
    if (!organization) return;

    reset({
      nameAr: organization.nameAr,
      nameEn: organization.nameEn,
      slug: organization.slug,
      type: organization.type,
      primaryColor: organization.primaryColor,
      secondaryColor: organization.secondaryColor,
    });
  }, [organization, reset]);

  async function onSubmit(
    data: CreateOrganizationInput
  ) {
    if (!organization) return;

    try {
      await mutation.mutateAsync({
        id: organization.id,
        data,
      });

      toast.success(
        "Organization updated successfully"
      );

      onOpenChange(false);
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to update organization"
      );
    }
  }

  return (
    <FormDialog
      open={open}
      title="Edit Organization"
      onOpenChange={onOpenChange}
      onSubmit={handleSubmit(onSubmit)}
      loading={mutation.isPending}
      loadingText="Saving..."
      submitText="Save Changes"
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