import express, { Application } from "express";
import cors from "cors";
import userRoutes from "./routes/user.route";
import { errorHandler } from '@/middlewares/error.middleware';
import '@/types';

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ status: "OK" });
});

app.use("/api/users", userRoutes);
app.use(errorHandler);

export default app;
