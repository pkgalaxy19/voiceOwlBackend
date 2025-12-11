import mongoose from "mongoose";

const transcriptionSchema = new mongoose.Schema(
  {
    audioUrl: { type: String, required: true },
    transcription: { type: String, required: true },
    source: { type: String, enum: ["dummy", "azure"], default: "dummy" },
    createdAt: { type: Date, default: Date.now, index: true }
  },
  { versionKey: false }
);

export const Transcription = mongoose.model("Transcription", transcriptionSchema);
