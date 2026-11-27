import express from "express";
const router = express.Router();
import { prisma } from "../lib/prisma";
router.get("/", async (req, res) => {
  const code = crypto.randomUUID();

  await prisma.tickets.create({ data: { code: code } });
  res.send(code);
});
export default router;
