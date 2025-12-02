// src/models/store.js
import mongoose from "mongoose";

const storeSchema = new mongoose.Schema(
    {
        vendor_id: { type: Number, required: false },
        name: { type: String, required: false },
        domain: { type: String, required: false },
        is_default: { type: Boolean, default: false }
    },
    { timestamps: true }
);

export const Store = mongoose.model("Store", storeSchema);
