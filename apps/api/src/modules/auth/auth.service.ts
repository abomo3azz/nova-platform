import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { authRepository } from "./auth.repository.js";
import type { LoginInput } from "./auth.types.js";

const JWT_SECRET =
  process.env.JWT_SECRET || "nova-platform-secret";

export const authService = {
  async login(data: LoginInput) {
    const user = await authRepository.findByEmail(
      data.email
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    if (user.status !== "ACTIVE") {
      throw new Error("User is disabled");
    }

    const passwordMatch = await bcrypt.compare(
      data.password,
      user.password
    );

    if (!passwordMatch) {
      throw new Error("Invalid email or password");
    }

    await authRepository.updateLastLogin(user.id);

    const token = jwt.sign(
      {
        sub: user.id,
        organizationId: user.organizationId,
        organizationSlug: user.organization.slug,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        organization: {
          id: user.organization.id,
          nameAr: user.organization.nameAr,
          nameEn: user.organization.nameEn,
          slug: user.organization.slug,
        },
      },
    };
  },
};