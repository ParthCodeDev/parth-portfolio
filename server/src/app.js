import cors from "cors";
import express from "express";
import { createPortfolioRoutes } from "./routes/portfolioRoutes.js";

export function createApp({ dbEnabledRef }) {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    }),
  );
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_request, response) => {
    response.json({
      success: true,
      status: "ok",
      persistence: dbEnabledRef.current ? "mongodb" : "memory",
    });
  });

  app.use("/api/portfolio", createPortfolioRoutes({ dbEnabledRef }));

  app.use((error, _request, response, _next) => {
    response.status(500).json({
      success: false,
      message: error.message || "Unexpected server error.",
    });
  });

  return app;
}
