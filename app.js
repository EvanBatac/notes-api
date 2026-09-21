import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
dotenv.config();
const app = express();

const port = Number(process.env.PORT);
app.use(express.json());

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
