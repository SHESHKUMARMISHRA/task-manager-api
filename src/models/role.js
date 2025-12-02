// src/models/role.js
import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            unique: true,
            required: true
        },
        guard_name: {
            type: String,
            default: "web"
        },

        // many-to-many: Role <-> User
        users: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        ]
    },
    { timestamps: true }
);

export const Role = mongoose.model("Role", roleSchema);
