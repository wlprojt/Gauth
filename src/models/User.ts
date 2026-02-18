import mongoose, { Schema, models, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
    },
    provider: {
      type: String,
      default: "google",
    },
  },
  { timestamps: true }
);

// Prevent model overwrite in dev (Next.js hot reload fix)
const User = models.User || model("User", UserSchema);

export default User;
