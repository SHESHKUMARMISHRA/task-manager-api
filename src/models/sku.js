import mongoose from "mongoose";

const skuSchema = new mongoose.Schema(
    {
        product_id: {
            type: mongoose.Schema.Types.ObjectId, 
            ref: "Product",
            required: true
        },
        sku: {
            type: String,
            required: true,
            unique: true
        },
        price: {
            type: Number
        },
        compare_at_price: {
            type: Number
        },
        inventory_quantity: {
            type: Number,
            default: 0
        },
        inventory_policy: {
            type: String,
            enum: ["deny", "continue"],
            default: "deny"
        },
        attributes: {
            type: mongoose.Schema.Types.Mixed // JSON equivalent
        },
        active: {
            type: Boolean,
            default: true
        }
    },
    { 
        timestamps: true 
    }
);

export const Sku = mongoose.model("Sku", skuSchema);
