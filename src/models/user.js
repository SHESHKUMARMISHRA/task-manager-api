// src/models/user.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    uuid: { type: String, unique: true },

    name: { type: String, required: true },

    email: { type: String, unique: true, required: true },

    password: { type: String, required: true, select: false },

    phone: { type: String },

    is_vendor: { type: Boolean, default: false },

    email_verified_at: { type: Date },

    last_login_at: { type: Date },

    // Relations (Mongoose-style)
    roles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
      },
    ],

    // One-to-one vendor
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
    },

    // Soft delete
    deleted_at: { type: Date, default: null },
  },
  { timestamps: true }
);

/* ----------------------------------------------------
   PASSWORD HASHING (REPLACES beforeCreate & beforeUpdate)
---------------------------------------------------- */
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

/* ----------------------------------------------------
   INSTANCE METHOD → verifyPassword()
---------------------------------------------------- */
userSchema.methods.verifyPassword = function (password) {
  return bcrypt.compare(password, this.password);
};

/* ----------------------------------------------------
   Hide Password in JSON output
---------------------------------------------------- */
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

/* ----------------------------------------------------
   MODEL EXPORT
---------------------------------------------------- */
export const User = mongoose.model("User", userSchema);
