import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, "../../.env");

dotenv.config({ path: envPath });

const port = Number(process.env.PORT || 5000);
const dbEnabledRef = { current: false };

const startServer = async () => {
  dbEnabledRef.current = await connectDb();
  const app = createApp({ dbEnabledRef });

  app.listen(port, () => {
    console.log(`Portfolio API running on http://localhost:${port}`);
  });
};

startServer().catch((error) => {
  console.error("Unable to start the portfolio API.", error);
  process.exit(1);
});
