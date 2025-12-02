// src/models/orderItem.js
import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
    {
        order_id: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
        sku_id: { type: mongoose.Schema.Types.ObjectId, ref: "Sku", required: true },
        vendor_id: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },

        price: { type: Number, required: true },
        qty: { type: Number, required: true },
        total: { type: Number, required: true },

        commission_amount: { type: Number, default: 0 },
        status: { type: String, default: "ordered" }
    },
    { timestamps: true }
);

/*
|--------------------------------------------------------------------------
| Post-Save Hook: Update Inventory
|--------------------------------------------------------------------------
| When an order item is created, we decrement SKU inventory and log the 
| inventory transaction in the Inventory collection.
|--------------------------------------------------------------------------
*/
orderItemSchema.post("save", async function (doc, next) {
    try {
        const Sku = mongoose.model("Sku");
        const Inventory = mongoose.model("Inventory");

        const sku = await Sku.findById(doc.sku_id);
        if (!sku) return next();

        let change;

        // If deny policy and insufficient inventory
        if (sku.inventory_policy === "deny" && sku.inventory_quantity < doc.qty) {
            change = -sku.inventory_quantity;

            if (sku.inventory_quantity !== 0) {
                sku.inventory_quantity = 0;
                await sku.save();

                await Inventory.create({
                    sku_id: sku._id,
                    qty_change: change,
                    reason: "order_placed",
                    reference_id: doc.order_id
                });
            }
        } else {
            // Normal decrement
            change = -doc.qty;
            sku.inventory_quantity = sku.inventory_quantity - doc.qty;
            await sku.save();

            await Inventory.create({
                sku_id: sku._id,
                qty_change: change,
                reason: "order_placed",
                reference_id: doc.order_id
            });
        }

        next();
    } catch (err) {
        console.error("OrderItem post-save hook error:", err);
        next();
    }
});

export const OrderItem = mongoose.model("OrderItem", orderItemSchema);
