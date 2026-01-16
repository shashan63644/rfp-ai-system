import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    company: { type: String, required: true },
    phone: { type: String }
  },
  { timestamps: true }
);

// ✅ Prevent model overwrite during nodemon reload
export default mongoose.models.Vendor ||
  mongoose.model("Vendor", vendorSchema);