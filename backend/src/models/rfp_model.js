import mongoose from "mongoose";

const rfpSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    budget: {
      type: String
    },

    timeline: {
      type: String
    },

    deliverables: {
      type: [String],
      default: []
    },

    vendors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vendor"
      }
    ],

    // ✅ RFP STATUS
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "OPEN"
    }
  },
  {
    timestamps: true
  }
);

const Rfp = mongoose.model("Rfp", rfpSchema);

export default Rfp;