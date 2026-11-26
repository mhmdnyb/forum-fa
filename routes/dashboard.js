const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const auth = require("../middlewares/auth");
router.get("/", auth, (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  const info = jwt.decode(token);

  res.json(info);
});
module.exports = router;
