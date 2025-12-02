import mongoose from "mongoose";

const personalAccessTokenSchema = new mongoose.Schema(
  {
    tokenable_type: { type: String, required: true },     // e.g., "User"
    tokenable_id: { type: mongoose.Schema.Types.ObjectId, required: true }, // Reference ID (polymorphic)
    name: { type: String, required: true },
    token: { type: String, required: true, unique: true, maxlength: 64 },
    abilities: { type: String },                          // Text → String
    last_used_at: { type: Date },
    expires_at: { type: Date }
  },
  { timestamps: true } // same as createdAt & updatedAt
);

export const PersonalAccessToken = mongoose.model(
  "PersonalAccessToken",
  personalAccessTokenSchema
);
