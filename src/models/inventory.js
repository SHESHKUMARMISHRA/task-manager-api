// src/models/inventory.js
import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
    {
        sku_id: {
            type: Number,
            required: true
        },
        qty_change: {
            type: Number,
            required: true
        },
        reason: {
            type: String,
            default: null
        },
        reference_id: {
            type: Number,
            default: null
        }
    },
    { timestamps: true }
);

// Relationship example (similar to Sequelize belongsTo)
// inventorySchema.virtual("sku", {
//     ref: "Sku",
//     localField: "sku_id",
//     foreignField: "id",
//     justOne: true
// });

export const Inventory = mongoose.model("Inventory", inventorySchema);
