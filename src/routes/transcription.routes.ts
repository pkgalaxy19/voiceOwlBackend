import { Router } from "express";
import { createTranscription, getRecentTranscriptions } from "../controllers/transcription.controller.js";
import { createAzureTranscription } from "../controllers/azure.controller.js";

const router = Router();

router.post("/transcription", createTranscription);
router.get("/transcriptions", getRecentTranscriptions);
router.post("/azure-transcription", createAzureTranscription);


export default router;
