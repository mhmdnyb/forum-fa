const express = require("express");
require("dotenv").config();
const Users = require("./models/users");
const userRouter = require("./routes/users");
const database = require("./database");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

app.use("/users", userRouter);
const startServer = async () => {
  try {
    await database.sync({ force: true });
    app.listen(3000, "0.0.0.0", () => {
      console.log("Server running on http://127.0.0.1:3000");
    });
  } catch (error) {
    console.log(error);
  }
};
startServer();
