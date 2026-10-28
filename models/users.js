const { DataTypes } = require("sequelize");
const database = require("../database");
const Users = database.define("users", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    unique: true,
    primaryKey: true,
  },
  username: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    unique: false,
    allowNull: false,
  },
});
module.exports = Users;
