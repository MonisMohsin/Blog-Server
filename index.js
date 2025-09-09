import express from "express";
import dotenv from "dotenv";
import connectToMongo from "./config/db.js";
import cors from "cors";

import authRouter from "./routes/blog.js";

dotenv.config();

const app = express();
const PORT = 9000;
connectToMongo();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

//api routes
app.use("/api/v1", authRouter);

app.listen(PORT, () => {
  console.log(`API is running on http://localhost:${PORT}`);
});
