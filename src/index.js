import express, { Router } from "express";
import "dotenv/config";
import { router } from "./routes/users.routes.js";
import {router as adminRouter} from "./routes/admin.routes.js"



const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.use("/auth", router);
app.use("/admin", adminRouter);

app.use((req, res) => {
  res.status(404).json({ error: " Route Not Found" });
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({ error: err.message });
});

app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));
