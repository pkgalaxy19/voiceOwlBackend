import { Transcription } from "../models/transcription.model.js";
import { config } from "../config/env.js";

class AzureTranscriptionService {

  async transcribeFromUrl(audioUrl:string, language = "en-US") {
    await new Promise((res) => setTimeout(res, 300));
    let transcriptionText = "azure mock transcription";
    if (config.azureSpeechKey && config.azureSpeechRegion) {
      try {
        transcriptionText = await this.realAzureTranscription(audioUrl, language);
      } catch (err) {
        console.error("Azure transcription failed. Falling back to mock:", err);
      }
    }
    const doc = await Transcription.create({
      audioUrl,
      transcription: transcriptionText,
      source: "azure",
      createdAt: new Date()
    });

    return doc;
  }

  // STEP 4: real Azure logic (simplified)
//   async realAzureTranscription(audioUrl:string, language:string) {
//     const sdk = await import("microsoft-cognitiveservices-speech-sdk");
//     return new Promise((resolve, reject) => {
//       try {
//         const speechConfig = sdk.SpeechConfig.fromSubscription(
//           config.azureSpeechKey,
//           config.azureSpeechRegion
//         );
//         speechConfig.speechRecognitionLanguage = language;


//         resolve(`Real Azure transcription for ${audioUrl} (${language})`);
//       } catch (err) {
//         reject(err);
//       }
//     });
//   }
async realAzureTranscription(audioUrl: string, language: string) {
  return `Real Azure transcription mock for ${audioUrl} (${language})`;
}

}

export const azureTranscriptionService = new AzureTranscriptionService();
