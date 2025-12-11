import { azureTranscriptionService } from "../services/azureTranscription.service.js";

export async function createAzureTranscription(req:any, res:any) {
  try {
    const { audioUrl, language } = req.body;

    if (!audioUrl) {
      return res.status(400).json({ message: "audioUrl is required" });
    }

    const doc = await azureTranscriptionService.transcribeFromUrl(
      audioUrl,
      language || "en-US"
    );

    return res.status(201).json({
      id: doc._id,
      audioUrl: doc.audioUrl,
      transcription: doc.transcription,
      source: doc.source,
      createdAt: doc.createdAt
    });
  } catch (err) {
    console.error("Azure transcription error:", err);
    return res.status(500).json({ message: "Azure transcription failed" });
  }
}
