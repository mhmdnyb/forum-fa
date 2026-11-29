import express from "express";
const router = express.Router();
import Joi from "joi";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";
import auth from "../middlewares/auth";
import Multer from "multer";
import handlePassword from "../services/handlePassword";
import handleUsername from "../services/handleUsername";

interface AuthTokenPayload extends jwt.JwtPayload {
  username: string;
  id: number;
}

const storage = Multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = Multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
}).single("avatar");

//create account
router.post("/signup", async (req, res) => {
  const { username, password, ticket } = req.body;
  const scheme = Joi.object({
    username: Joi.string().min(5).required(),
    password: Joi.string().min(5).required(),
    ticket: Joi.string().required(),
  });
  const ticketValidate = await prisma.tickets.findFirst({
    where: { code: ticket },
  });
  if (!ticketValidate) {
    res.status(401).json({ ok: false, message: "invalid invite code" });
    return;
  }

  const user = await prisma.users.findFirst({
    where: {
      username: username,
    },
  });
  if (user) {
    res.status(401).json({ ok: false, message: "username already exists" });
    return;
  }
  const { error } = scheme.validate({
    username: username,
    password: password,
    ticket: ticket,
  });
  if (error) {
    res.status(401).json({ ok: false, message: error.message });
    return;
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.users.create({
    data: { username: username, password: hashedPassword },
  });
  await prisma.tickets.delete({
    where: { code: ticket },
  });
  res.status(201).send({ ok: true, message: "user created successfully" });
});

//all users
router.get("/", auth, async (req, res) => {
  const users = await prisma.users.findMany();
  res.json(
    users.map((user) => {
      return { ...user, password: null };
    }),
  );
});
//auth checker
router.post("/auth", async (req, res) => {
  const refreshToken = req.cookies?.refreshToken as string | undefined;
  if (!refreshToken) {
    res.status(403).json({ ok: false });
    return;
  }

  let refreshPayload: AuthTokenPayload;
  try {
    refreshPayload = jwt.verify(
      refreshToken,
      process.env.REF_KEY as string,
    ) as AuthTokenPayload;
  } catch {
    res.status(403).json({ ok: false });
    return;
  }

  const dbQuery = await prisma.users.findFirst({
    where: { id: refreshPayload.id },
  });
  if (!dbQuery || dbQuery.refToken !== refreshToken) {
    res.status(403).json({ ok: false });
    return;
  }

  const token =
    req.headers?.authorization?.split(" ")[1] ||
    (req.cookies?.token as string | undefined);

  try {
    if (!token) {
      throw new Error("Missing access token");
    }
    jwt.verify(token, process.env.SECRET_KEY as string);

    res.status(200).json({ ok: true });
  } catch {
    const newToken = jwt.sign(
      { username: refreshPayload.username, id: refreshPayload.id },
      process.env.SECRET_KEY as string,
      { expiresIn: "15m" },
    );
    res.cookie("token", newToken, { maxAge: 1000 * 60 * 10 });
    res.status(201).json({ token: newToken });
  }
});
//logging in
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await prisma.users.findFirst({
    where: {
      username: username,
    },
  });
  if (!user) {
    res.status(404).json({ ok: false, message: "user not found" });
    return;
  }
  const checkPassword = await bcrypt.compare(password, user.password);
  if (!checkPassword) {
    res.status(404).json({ ok: false, message: "wrong password" });
    return;
  }
  const token = jwt.sign(
    { username: username, id: user.id },
    process.env.SECRET_KEY as string,
    { expiresIn: "15m" },
  );
  const refreshToken = jwt.sign(
    { username: username, id: user.id },
    process.env.REF_KEY as string,
    { expiresIn: "14d" },
  );

  await prisma.users.update({
    where: {
      username: username,
    },
    data: { refToken: refreshToken },
  });
  res.cookie("token", token, { maxAge: 1000 * 60 * 10 });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: "strict",
  });

  res.status(200).json({ ok: true, token: token });
});
// router.get("/decode", (req, res) => {
//   const token = req.headers.authorization.split(" ")[1];
//   console.log(jwt.decode(token));
// });
import util from "util";
const uploadAsync = util.promisify(upload);

router.put("/update", auth, async (req, res) => {
  try {
    // 1. Wait for Multer to finish parsing the file and req.body
    await uploadAsync(req, res);

    const { username, password, newPassword } = req.body;

    // Prefer req.user.id if your `auth` middleware sets it; otherwise fallback to token
    const token =
      req.headers.authorization?.split(" ")[1] ||
      (req.cookies?.token as string | undefined);
    const jwtData = jwt.decode(token as string) as AuthTokenPayload;

    const user = await prisma.users.findFirst({ where: { id: jwtData.id } });
    if (!user) {
      return res.status(404).json({ ok: false, message: "User not found" });
    }

    // 2. Handle username update (avoid sending `res` inside the helper)
    if (username) {
      await handleUsername(username, jwtData.id, res);
    }

    // 3. Handle password update only when both fields are present
    if (password && newPassword) {
      const doesPasswordMatch = await bcrypt.compare(password, user.password);
      if (!doesPasswordMatch) {
        return res
          .status(400)
          .json({ ok: false, message: "Current password is incorrect" });
      }
      await handlePassword(user, newPassword, jwtData.id, res);
    }

    // 4. Send a single response once all operations succeed
    return res.status(201).json({
      ok: true,
      message: "Profile updated successfully",
    });
  } catch (err) {
    if (err instanceof Multer.MulterError) {
      return res.status(400).json({ ok: false, message: err.message });
    }
    const message = err instanceof Error ? err.message : "Server error";
    return res
      .status(500)
      .json({ ok: false, message: message || "Server error" });
  }
});
//logout route
router.delete("/logout", async (req, res) => {
  const refreshToken = req.cookies?.refreshToken as string | undefined;
  if (refreshToken) {
    await prisma.users.updateMany({
      where: { refToken: refreshToken },
      data: { refToken: null },
    });
  }
  res.clearCookie("token");
  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "strict",
  });
  res.status(200).json({ ok: true });
});
export default router;
