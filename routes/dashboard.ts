import express from "express";
import jwt from "jsonwebtoken";
const router = express.Router();

import auth from "../middlewares/auth";
router.get("/", auth, (req, res) => {
  const bearer = req.headers.authorization;
  if (bearer) {
    const token = bearer.split(" ")[1];
    const info = jwt.decode(token);

    res.json(info);
  }
});
export default router;
