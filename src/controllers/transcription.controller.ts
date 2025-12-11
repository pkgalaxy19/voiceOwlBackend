import { transcriptionService } from "../services/transcription.service.js";

export async function createTranscription(req: any, res: any) {
  try {
    const { audioUrl } = req.body;

    if (!audioUrl) {
      return res.status(400).json({ message: "audioUrl is required" });
    }

    const doc = await transcriptionService.createDummyTranscription(audioUrl);

    return res.status(201).json({
      id: doc._id,
      audioUrl: doc.audioUrl,
      transcription: doc.transcription,
      source: doc.source,
      createdAt: doc.createdAt
    });
  } catch (err:any) {
    console.error("Error in createTranscription:", err);
    return res.status(500).json({
      message: "Failed to create transcription",
      error: err.message
    });
  }
}

export async function getRecentTranscriptions(req: any, res: any) {
  try {
    const records = await transcriptionService.getRecentTranscriptions(30);
    return res.json(records);
  } catch (err) {
    console.error("Error fetching transcriptions:", err);
    return res.status(500).json({ message: "Failed to fetch transcriptions" });
  }
}
