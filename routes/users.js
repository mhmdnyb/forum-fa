const express = require("express");
const router = express.Router();
const Joi = require("joi");
const bycrypt = require("bcrypt");
const Users = require("../models/users");
const jwt = require("jsonwebtoken");
const auth = require("../middlewares/auth");
//create account
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const scheme = Joi.object({
    username: Joi.string().min(5).required(),
    password: Joi.string().min(5).required(),
  });

  const user = await Users.findOne({
    where: {
      username: username,
    },
  });
  if (user) {
    res.status(401).json({ ok: false, message: "username already exists" });
    return;
  }
  const { error } = scheme.validate({ username: username, password: password });
  if (error) {
    res.status(401).json({ ok: false, message: error.message });
    return;
  }
  const hashedPassword = await bycrypt.hash(password, 10);
  await Users.create({ username: username, password: hashedPassword });
  res.status(201).send({ ok: true, message: "user created successfully" });
});
module.exports = router;
//all users
router.get("/", auth, async (req, res) => {
  const users = await Users.findAll();
  res.json(
    users.map((user) => {
      return { ...user.dataValues, password: null };
    }),
  );
});
//auth checker
router.get("/auth", auth, (req, res) => {
  const token = req.headers?.authorization?.split(" ")[1];
  try {
    jwt.verify(token, process.env.SECRET_KEY);
    res.status(200).json({ ok: true });
  } catch (error) {
    res.status(403).json({ ok: false });
  }
});
//logging in
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await Users.findOne({
    where: {
      username: username,
    },
  });
  if (!user) {
    res.status(404).json({ ok: false, message: "user not found" });
    return;
  }
  const checkPassword = await bycrypt.compare(password, user.password);
  if (!checkPassword) {
    res.status(404).json({ ok: false, message: "wrong password" });
    return;
  }
  const token = jwt.sign(
    { username: username, id: user.id },
    process.env.SECRET_KEY,
  );
  res.status(200).json({ ok: true, token: token });
});
