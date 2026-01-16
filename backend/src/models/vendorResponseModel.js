import mongoose from "mongoose";

const vendorResponseSchema = new mongoose.Schema(
  {
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: false
    },
    rfpId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Rfp",
      required: false
    },
    price: Number,
    timeline: String,
    scope: [String],
    rawEmail: String
  },
  { timestamps: true }
);

export default mongoose.model("VendorResponse", vendorResponseSchema);