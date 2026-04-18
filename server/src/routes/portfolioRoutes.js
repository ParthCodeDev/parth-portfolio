import { Router } from "express";
import { createPortfolioController } from "../controllers/portfolioController.js";

export function createPortfolioRoutes(dependencies) {
  const router = Router();
  const controller = createPortfolioController(dependencies);

  router.get("/", controller.getPortfolio);
  router.put("/", controller.updatePortfolio);
  router.post("/pages", controller.createCustomPage);

  return router;
}
