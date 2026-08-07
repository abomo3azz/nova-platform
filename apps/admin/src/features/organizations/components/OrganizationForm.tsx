import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

import type { CreateOrganizationInput } from "../schema/createOrganization.schema";

type Props = {
  register: UseFormRegister<CreateOrganizationInput>;
  errors: FieldErrors<CreateOrganizationInput>;
  watch: UseFormWatch<CreateOrganizationInput>;
  setValue: UseFormSetValue<CreateOrganizationInput>;
};

export function OrganizationForm({
  register,
  errors,
}: Props) {
  return (
    <>
      <div style={{ marginBottom: 18 }}>
        <label>Arabic Name</label>

        <input
          {...register("nameAr")}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 6,
          }}
        />

        <div style={{ color: "red", fontSize: 13 }}>
          {errors.nameAr?.message}
        </div>
      </div>

      <div style={{ marginBottom: 18 }}>
        <label>English Name</label>

        <input
          {...register("nameEn")}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 6,
          }}
        />

        <div style={{ color: "red", fontSize: 13 }}>
          {errors.nameEn?.message}
        </div>
      </div>

      <div style={{ marginBottom: 18 }}>
        <label>Slug</label>

        <input
          {...register("slug")}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 6,
          }}
        />

        <div style={{ color: "red", fontSize: 13 }}>
          {errors.slug?.message}
        </div>
      </div>

      <div style={{ marginBottom: 18 }}>
        <label>Type</label>

        <select
          {...register("type")}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 6,
          }}
        >
          <option value="SCHOOL">🏫 School</option>
          <option value="COMPANY">🏢 Company</option>
        </select>
      </div>

      <div
        style={{
          display: "flex",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div style={{ flex: 1 }}>
          <label>Primary Color</label>

          <input
            type="color"
            {...register("primaryColor")}
            style={{
              width: "100%",
              height: 44,
              marginTop: 6,
            }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <label>Secondary Color</label>

          <input
            type="color"
            {...register("secondaryColor")}
            style={{
              width: "100%",
              height: 44,
              marginTop: 6,
            }}
          />
        </div>
      </div>
    </>
  );
}