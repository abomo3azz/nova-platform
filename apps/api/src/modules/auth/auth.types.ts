export type LoginInput = {
  email: string;
  password: string;
};

export type JwtPayload = {
  id: string;
  organizationId: string;
  role: "OWNER" | "ADMIN" | "STAFF";
};