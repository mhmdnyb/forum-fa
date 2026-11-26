const bcrypt = require("bcrypt");
module.exports = async (user, newPassword, id, res) => {
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  try {
    await user.update({ password: hashedPassword }, { where: { id: id } });
    res
      .status(200)
      .json({ ok: true, message: "password updated successfully" });
  } catch (error) {
    res.status(500).json({ ok: false, message: "error updating password" });
  }
};
