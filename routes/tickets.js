const express = require("express");
const router = express.Router();
const Tickets = require("../models/tickets");
router.get("/", async (req, res) => {
  const code = crypto.randomUUID();
  await Tickets.create({ code: code });
  res.send(code);
});
module.exports = router;
