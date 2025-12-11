// import axios from "axios";
import { Transcription } from "../models/transcription.model.js";

/**
 * Simple retry helper — retries failed async operations.
 */
async function retry(fn: Function, retries = 2, delay = 300) {
  try {
    return await fn();
  } catch (err) {
    if (retries <= 0) throw err;

    await new Promise((res) => setTimeout(res, delay));
    return retry(fn, retries - 1, delay);
  }
}

class TranscriptionService {
  /**
   * Creates a dummy transcription record.
   */
 async createDummyTranscription(audioUrl:string) {
  // Mock download: does not call external URLs
  await new Promise((resolve) => setTimeout(resolve, 300));

  const transcriptionText = "transcribed text";

  const doc = await Transcription.create({
    audioUrl,
    transcription: transcriptionText,
    source: "dummy",
    createdAt: new Date()
  });

  return doc;
}

  /**
   * Fetch transcriptions from last N days (default: 30 days)
   */
  async getRecentTranscriptions(days = 30) {
    const since = new Date();
    since.setDate(since.getDate() - days);

    return Transcription.find({
      createdAt: { $gte: since }
    }).sort({ createdAt: -1 });
  }
}

export const transcriptionService = new TranscriptionService();
