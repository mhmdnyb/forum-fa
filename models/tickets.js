const database = require("../database");
const { DataTypes } = require("sequelize");
const Tickets = database.define("tickets", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    allowNull: false,
    unique: true,
    primaryKey: true,
  },
  code: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
});
module.exports = Tickets;
