import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { prisma } from "../lib/prisma";

interface User extends jwt.JwtPayload {
  username: string;
  id: number;
}

export default async (req: Request, res: Response, next: NextFunction) => {
  const token =
    req.headers?.authorization?.split(" ")[1] ||
    (req.cookies?.token as string | undefined);
  const secret = process.env.SECRET_KEY;
  const refreshToken = req.cookies?.refreshToken as string | undefined;

  if (!token || !refreshToken) {
    res.status(403).json({ ok: false, message: "Unauthorized" });
    return;
  }

  try {
    const user = jwt.decode(token) as User | null;
    if (!user || typeof user.id !== "number") {
      res.status(403).json({ ok: false, message: "Invalid token" });
      return;
    }
    const userInfo = await prisma.users.findFirstOrThrow({
      where: { id: user.id },
    });
    if (userInfo.refToken !== refreshToken) {
      res.status(403).json({ ok: false, message: "Invalid refresh token" });
      return;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid token";
    res.status(403).json({ ok: false, message });
    return;
  }

  if (!secret) {
    res.status(500).json({ ok: false, message: "SECRET_KEY is not configured" });
    return;
  }

  try {
    jwt.verify(token, secret);
    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid token";
    res.status(403).json({ ok: false, message });
  }
};
