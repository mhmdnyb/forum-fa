import express from "express";
import "dotenv/config";
import userRouter from "./routes/users";
import ticketRouter from "./routes/tickets";
import dashRouter from "./routes/dashboard";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/tickets", ticketRouter);
app.use("/users", userRouter);
app.use("/dashboard", dashRouter);
const startServer = async () => {
  try {
    app.listen(3000, "0.0.0.0", () => {
      console.log("Server running on http://127.0.0.1:3000");
    });
  } catch (error) {
    console.log(error);
  }
};
startServer();
