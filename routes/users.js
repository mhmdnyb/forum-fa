const express = require("express");
const router = express.Router();
const Joi = require("joi");
const bycrypt = require("bcrypt");
const Users = require("../models/users");
const jwt = require("jsonwebtoken");
const auth = require("../middlewares/auth");
const Ticket = require("../models/tickets");
const handleUsername = require("../services/handleUsername");
const handlePassword = require("../services/handlePassword");
const Multer = require("multer");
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
  const ticketValidate = await Ticket.findOne({ where: { code: ticket } });
  if (!ticketValidate) {
    res.status(401).json({ ok: false, message: "invalid invite code" });
    return;
  }

  const user = await Users.findOne({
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
  const hashedPassword = await bycrypt.hash(password, 10);
  await Users.create({ username: username, password: hashedPassword });
  ticketValidate.destroy();
  res.status(201).send({ ok: true, message: "user created successfully" });
});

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
router.post("/auth", async (req, res) => {
  const token = req.headers?.authorization?.split(" ")[1];
  const { refreshToken } = req.body;
  const { username, id } = jwt.decode(token);
  const dbQuery = await Users.findOne({ where: { id: id } });

  try {
    jwt.verify(token, process.env.SECRET_KEY);

    res.status(200).json({ ok: true });
  } catch (error) {
    if (dbQuery.refToken === refreshToken) {
      res.status(201).json({
        token: jwt.sign(
          { username: username, id: id },
          process.env.SECRET_KEY,
          { expiresIn: "15m" },
        ),
      });
    } else {
      res.status(403).json({ ok: false });
    }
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
    { expiresIn: "10s" },
  );
  const refreshToken = jwt.sign(
    { username: username, id: user.id },
    process.env.REF_KEY,
    { expiresIn: "14d" },
  );
  user.update({ refToken: refreshToken });

  res.status(200).json({ ok: true, token: token, refreshToken: refreshToken });
});
// router.get("/decode", (req, res) => {
//   const token = req.headers.authorization.split(" ")[1];
//   console.log(jwt.decode(token));
// });
const util = require("util");
const uploadAsync = util.promisify(upload);

router.put("/update", auth, async (req, res) => {
  try {
    // 1. Wait for Multer to finish parsing the file and req.body
    await uploadAsync(req, res);

    const { username, password, newPassword } = req.body;

    // Prefer req.user.id if your `auth` middleware sets it; otherwise fallback to token
    const token = req.headers.authorization?.split(" ")[1];
    const jwtData = req.user || jwt.decode(token);

    const user = await Users.findOne({ where: { id: jwtData.id } });
    if (!user) {
      return res.status(404).json({ ok: false, message: "User not found" });
    }

    // 2. Handle username update (avoid sending `res` inside the helper)
    if (username) {
      await handleUsername(username, jwtData.id);
    }

    // 3. Handle password update only when both fields are present
    if (password && newPassword) {
      const doesPasswordMatch = await bcrypt.compare(password, user.password);
      if (!doesPasswordMatch) {
        return res
          .status(400)
          .json({ ok: false, message: "Current password is incorrect" });
      }
      await handlePassword(user, newPassword, jwtData.id);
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
    return res
      .status(500)
      .json({ ok: false, message: err.message || "Server error" });
  }
});

module.exports = router;
