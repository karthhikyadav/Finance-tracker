import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";

// Force-load backend/.env using current working directory
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("MONGO_URI is missing. Check backend/.env path and filename.");
    }

    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};
