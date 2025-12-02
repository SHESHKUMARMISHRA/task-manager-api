import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    uuid: { type: String, unique: true },
    vendor_id: { type: Number, default: null },
    filename: { type: String, required: true },
    path: { type: String, required: true },
    disk: { type: String, default: "s3" },
    mime: { type: String, default: null },
    size: { type: Number, default: null },
    meta: { type: Object, default: null }
  },
  { timestamps: true }
);

// If you want reference to Vendor model
mediaSchema.virtual("vendor", {
  ref: "Vendor",
  localField: "vendor_id",
  foreignField: "id",
  justOne: true
});

export const Media = mongoose.model("Media", mediaSchema);
