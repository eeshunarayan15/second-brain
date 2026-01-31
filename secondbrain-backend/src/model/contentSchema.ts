import mongoose, { Document, Schema } from "mongoose";

export interface IContent extends Document {
  title: string;
  link: string;
  type: "youtube" | "twitter"; // enum type
  userId: mongoose.Types.ObjectId;
}

const contentSchema = new Schema<IContent>({
  title: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["youtube", "twitter"],
    required: true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export const ContentModel = mongoose.model<IContent>("Content", contentSchema);
