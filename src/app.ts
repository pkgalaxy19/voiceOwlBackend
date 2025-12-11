import express from 'express';
import cors from "cors";
import transcriptionRoutes from "./routes/transcription.routes.js";

const app = express();

app.use(express.json());

app.use(cors({ origin: "*" }));

// temp health route for testing
app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});

app.use("/api", transcriptionRoutes);

export default app;
