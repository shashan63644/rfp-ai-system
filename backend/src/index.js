import "./config/env.js";
// core imports
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

// route imports
import vendorResponseRoutes from "./routes/vendorResponseRoutes.js";
import rfpRoutes from "./routes/rfpRoutes.js";
import vendorRoutes from "./routes/vendorRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

// create express app
const app = express();

// middleware
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
  })
);

app.use(express.json());

// routes
app.use("/api/rfps", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/vendor-responses", vendorResponseRoutes);

// database connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});