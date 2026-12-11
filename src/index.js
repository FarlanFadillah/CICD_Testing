import express from "express";
import morgan from "morgan";
import cors from "cors";
import router from "./routes.js";
import { globalErrorHandler } from "./shared/middlewares/error.middleware.js";

const app = express();

app.use(express.json({ type: "application/json" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cors());

app.use(router);

app.get("/api/v1/testing", (req, res, next) => {
  res.status(200).json({
    success: true,
    message: "Server runing",
  });
});

app.use(globalErrorHandler);

app.listen(3000, (err) => {
  if (err) console.log(err);
  console.log(`Server running on http://localhost:3000`);
});
