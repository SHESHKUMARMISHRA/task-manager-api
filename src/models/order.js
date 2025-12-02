import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        order_number: { type: String, unique: true },

        user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

        status: {
            type: String,
            enum: [
                "pending",
                "paid",
                "processing",
                "shipped",
                "delivered",
                "cancelled",
                "refunded"
            ],
            default: "pending"
        },

        payment_status: {
            type: String,
            enum: ["pending", "authorized", "paid", "failed", "refunded"],
            default: "pending"
        },

        currency: { type: String, default: "INR" },

        subtotal: { type: Number, default: 0 },
        shipping_amount: { type: Number, default: 0 },
        tax_amount: { type: Number, default: 0 },
        discount_amount: { type: Number, default: 0 },
        total: { type: Number, default: 0 },

        address_shipping_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Address",
            default: null
        },
        address_billing_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Address",
            default: null
        },

        placed_at: { type: Date, default: null },

        // Order items (replacing hasMany)
        items: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "OrderItem"
            }
        ]
    },
    { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
