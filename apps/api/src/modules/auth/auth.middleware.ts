import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { authRepository } from "./auth.repository.js";

const JWT_SECRET =
  process.env.JWT_SECRET || "nova-platform-secret";

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authorization =
      req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const token = authorization.replace(
      "Bearer ",
      ""
    );

    const payload = jwt.verify(
      token,
      JWT_SECRET
    ) as {
      sub: string;
    };

    const user = await authRepository.findById(
      payload.sub
    );

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    req.user = user;

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}