import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";
import { dbConnect } from "./src/database/db.database.js";
configDotenv();
import userRouter from "./src/routes/user.routes.js";
import messageRouter from "./src/routes/message.routes.js";
import cookieParser from "cookie-parser";
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "*",
  })
);

app.get("/", (req, res) => {
  res.send("<h1>Welcome to the App</h1>");
});

app.use("/api", userRouter);
app.use("/api/message", messageRouter);

app.listen(process.env.PORT || 5000, () => {
  dbConnect();
  console.log(
    `server running at the port of https://localhost:${
      process.env.PORT || 5000
    }`
  );
});
