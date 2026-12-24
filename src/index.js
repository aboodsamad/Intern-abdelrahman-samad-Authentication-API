import "dotenv/config";
import express from "express";
import { router } from "./routes/auth.routes.js";
import { router as adminRouter } from "./routes/admin.routes.js";
import { AppError } from "./utils/AppError.js";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.use("/auth", router);
app.use("/admin", adminRouter);

app.use((req, res) => {
  res.status(404).json({ error: " Route Not Found" });
});

app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  console.log(err);
  res.status(err.statusCode || 500).json({ error: "Internal server error " });
});

app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));
