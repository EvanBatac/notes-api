import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5173", "https://notes-frontend-ecru.vercel.app"],
    methods: ["GET", "POST", "PATCH", "DELETE"],
  }),
);

const port = Number(process.env.PORT);

//notes routes
app.use("/auth", authRoutes);
app.use("/notes", noteRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
