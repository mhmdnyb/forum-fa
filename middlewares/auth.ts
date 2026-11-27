import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { prisma } from "../lib/prisma";
type Refresh = {
  refreshToken: string;
};
interface User extends jwt.JwtPayload {
  username: string;
  id: number;
}
export default async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers?.authorization?.split(" ")[1];
  const secret = process.env.SECRET_KEY;
  const { refreshToken }: Refresh = req.body;
  if (!token) {
    res.status(403);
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
    if (userInfo.refToken != refreshToken) {
      res.status(403);
      return;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid token";
    res.status(403).json({ ok: false, message });
    return;
  }

  if (!secret) {
    throw new Error();
    return;
  }

  try {
    if (token) {
      jwt.verify(token, secret);
      next();
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid token";
    res.status(403).json({ ok: false, message });
  }
};
