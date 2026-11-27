import { prisma } from "../lib/prisma";
import jwt from "jsonwebtoken";
import Joi from "joi";
import "dotenv/config";
import { Response } from "express";
export default async (username: string, id: number, res: Response) => {
  const scheme = Joi.object({
    username: Joi.string()
      .min(5)
      .required()
      .pattern(new RegExp("^[a-z0-9_-]{5,15}$")),
  });

  try {
    const SECRET_KEY = process.env.SECRET_KEY;
    const { error } = scheme.validate({ username: username });
    if (error) {
      throw new Error(error.message);
    } else {
      await prisma.users.update({
        where: { id: id },
        data: { username: username },
      });
    }
    if (SECRET_KEY) {
      res.send(
        jwt.sign({ username: username, id: id }, SECRET_KEY, {
          expiresIn: "15s",
        }),
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error";

    res.status(500).send({ message: message });
  }
};
