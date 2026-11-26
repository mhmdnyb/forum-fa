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
  Image: {
    type: DataTypes.STRING,
    unique: false,
    allowNull: true,
  },
  refToken: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: true,
  },
});
module.exports = Users;
