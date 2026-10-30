const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
router.get("/", (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  const info = jwt.decode(token);
  if (!info) {
    res.json({});
  }
  res.json(info);
});
module.exports = router;
