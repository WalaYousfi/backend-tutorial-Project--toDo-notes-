import mongoose from "mongoose";

const notesSchema = mongoose.Schema(
  {
    title: String,
    desc: String,
    createdBy: mongoose.SchemaTypes.ObjectId,
  },
  { timestamps: true }
);

export const notesModel = mongoose.model("note", notesSchema);
