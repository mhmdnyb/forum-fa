import bcrypt from "bcrypt";
type User = {
  username: string;
  password: string;
  id: number;
  Image: string | null;
  refToken: string | null;
} | null;
import { Response } from "express";
import { prisma } from "../lib/prisma";
import { date } from "joi";
export default async (
  user: User | null,
  newPassword: string,
  id: number,
  res: Response,
) => {
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  try {
    await prisma.users.update({
      where: { id: id },
      data: { password: hashedPassword },
    });

    res
      .status(200)
      .json({ ok: true, message: "password updated successfully" });
  } catch (error) {
    res.status(500).json({ ok: false, message: "error updating password" });
  }
};
