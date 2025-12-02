// src/models/product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        vendor_id: { type: Number, required: false },
        store_id: { type: Number, required: false },

        name: { type: String, required: true },
        slug: { type: String, unique: true, required: true },

        short_description: { type: String },
        description: { type: String },

        type: {
            type: String,
            enum: ['simple', 'variable', 'digital', 'service'],
            default: 'simple'
        },

        status: {
            type: String,
            enum: ['draft', 'pending', 'published', 'archived'],
            default: 'draft'
        },

        featured: { type: Boolean, default: false },

        meta: { type: mongoose.Schema.Types.Mixed },

        deletedAt: { type: Date } // optional for soft delete (paranoid)
    },
    { timestamps: true }
);

// Mongoose automatically pluralizes the model name → "products"
export const Product = mongoose.model("Product", productSchema);
