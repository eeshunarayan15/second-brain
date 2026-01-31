import mongoose, { Document, Schema } from "mongoose";

export interface IShare extends Document {
  hash: string;
  userId: mongoose.Types.ObjectId;
  unique: boolean;
}

const linkSchema = new Schema<IShare>(
  {
    hash: { type: String, required: true },
    userId: {
      type: Schema.Types.ObjectId, // ✅ FIXED: use Schema.Types.ObjectId
      ref: "User",
      required: true,
    },
    unique: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const linkModel = mongoose.model<IShare>("Links", linkSchema);
