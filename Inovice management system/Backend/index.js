import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./dbconfig.js";

import authRoutes from "./Routes/authRoutes.js";
import invoiceRoutes from "./Routes/invoiceRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

/* ===== CORS CONFIG ===== */
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);

/* ===== MIDDLEWARE ===== */
app.use(express.json());

/* ===== ROUTES ===== */
app.use("/api/auth", authRoutes);
app.use("/api/invoices", invoiceRoutes);

/* ===== TEST ROUTE ===== */
app.get("/", (req, res) => {
  res.send("Backend is running");
});

/* ===== START SERVER ===== */
connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("DB Connection Failed:", err.message);
  });
