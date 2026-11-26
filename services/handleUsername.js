const Users = require("../models/users");
const jwt = require("jsonwebtoken");
const joi = require("joi");
const Joi = require("joi");
module.exports = async (username, id, res) => {
  const scheme = Joi.object({
    username: Joi.string()
      .min(5)
      .required()
      .pattern(new RegExp("^[a-z0-9_-]{5,15}$")),
  });

  try {
    const { error } = scheme.validate({ username: username });
    if (error) {
      throw new Error(error.message);
    } else {
      const changeUsername = await Users.update(
        { username: username },
        { where: { id: id } },
      );
    }

    res.send(
      jwt.sign({ username: username, id: id }, process.env.SECRET_KEY, {
        expiresIn: "15s",
      }),
    );
  } catch (error) {
    console.log("kir");
    res.status(500).send({ message: error.message });
  }
};
