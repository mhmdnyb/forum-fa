import express from "express";
import jwt from "jsonwebtoken";
const router = express.Router();

import auth from "../middlewares/auth";
router.get("/", auth, (req, res) => {
  const bearer = req.headers.authorization;
  const token =
    bearer?.split(" ")[1] || (req.cookies?.token as string | undefined);
  if (token) {
    const info = jwt.decode(token);

    res.json(info);
  }
});
export default router;
