import express, { Application } from "express";
import cors from "cors";
import userRoutes from "./routes/user.route";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ status: "OK" });
});

app.use("/api/users", userRoutes);

export default app;
