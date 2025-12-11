import app from './app.js';
import { connectDB } from './config/db.js';
import { config } from './config/env.js';

async function start() {
  await connectDB();

  app.listen(config.port, () => {
    console.log(`🚀 Server running on port ${config.port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server', err);
  process.exit()
})
