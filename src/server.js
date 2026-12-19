import "dotenv/config";
import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { chat, generateWebsite } from "./app.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT ?? 3000);
const appPasskey = process.env.APP_PASSKEY ?? "";

const corsOrigins = (process.env.CORS_ORIGIN ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors(corsOrigins.length ? { origin: corsOrigins } : undefined));
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));
app.use("/generated-sites", express.static(path.join(__dirname, "../generated-sites")));

function isValidPasskey(provided) {
  if (!appPasskey || typeof provided !== "string") return false;
  const expectedBuf = Buffer.from(appPasskey, "utf8");
  const providedBuf = Buffer.from(provided, "utf8");
  if (expectedBuf.length !== providedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

function requirePasskey(req, res, next) {
  if (!appPasskey) {
    return res.status(503).json({ error: "Server passkey is not configured." });
  }
  const provided = req.get("x-passkey") ?? req.body?.passkey;
  if (!isValidPasskey(provided)) {
    return res.status(401).json({ error: "Invalid or missing passkey." });
  }
  next();
}

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/verify-passkey", requirePasskey, (_req, res) => {
  res.json({ ok: true });
});

app.post("/chat", requirePasskey, async (req, res) => {
  try {
    const { message, history } = req.body;
    const response = await chat(message, history);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/generate-website", requirePasskey, async (req, res) => {
  try {
    const { message } = req.body;
    const response = await generateWebsite(message);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`ChatBot AI listening on http://localhost:${port}`);
});