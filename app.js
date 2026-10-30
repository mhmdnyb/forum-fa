const express = require("express");
require("dotenv").config();
const Users = require("./models/users");
const userRouter = require("./routes/users");
const database = require("./database");
const Tickets = require("./models/tickets");
const ticketRouter = require("./routes/tickets");
const dashRouter = require("./routes/dashboard");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/tickets", ticketRouter);
app.use("/users", userRouter);
app.use("/dashboard", dashRouter);
const startServer = async () => {
  try {
    await database.sync({ force: false });
    app.listen(3000, "0.0.0.0", () => {
      console.log("Server running on http://127.0.0.1:3000");
    });
  } catch (error) {
    console.log(error);
  }
};
startServer();
