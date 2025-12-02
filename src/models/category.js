// src/models/category.js
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        parent_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
        active: { type: Boolean, default: true }
    },
    { timestamps: true }
);

// Self reference population
categorySchema.virtual("children", {
    ref: "Category",
    localField: "_id",
    foreignField: "parent_id"
});

export const Category = mongoose.model("Category", categorySchema);
