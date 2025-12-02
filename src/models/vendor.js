// src/models/vendor.js
import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema(
    {
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

        company_name: { type: String },

        slug: { type: String },

        status: { 
            type: String, 
            enum: ["pending", "active", "suspended", "closed"], 
            default: "pending" 
        },

        rating: { 
            type: Number, 
            default: 0 
        },

        deletedAt: { type: Date, default: null } // to replace Sequelize paranoid
    },
    { timestamps: true }
);

// Soft delete helper (optional)
vendorSchema.methods.softDelete = function () {
    this.deletedAt = new Date();
    return this.save();
};

export const Vendor = mongoose.model("Vendor", vendorSchema);
