import {
  appendCustomPage,
  getPortfolioContent,
  replacePortfolioContent,
} from "../services/portfolioService.js";

export function createPortfolioController({ dbEnabledRef }) {
  return {
    getPortfolio: async (_request, response, next) => {
      try {
        const data = await getPortfolioContent(dbEnabledRef.current);
        response.json({
          success: true,
          persistence: dbEnabledRef.current ? "mongodb" : "memory",
          data,
        });
      } catch (error) {
        next(error);
      }
    },

    updatePortfolio: async (request, response, next) => {
      try {
        const data = await replacePortfolioContent(dbEnabledRef.current, request.body);
        response.json({
          success: true,
          persistence: dbEnabledRef.current ? "mongodb" : "memory",
          data,
        });
      } catch (error) {
        next(error);
      }
    },

    createCustomPage: async (request, response, next) => {
      try {
        const payload = request.body;

        if (!payload?.slug || !payload?.title) {
          response.status(400).json({
            success: false,
            message: "slug and title are required to create a custom page.",
          });
          return;
        }

        const data = await appendCustomPage(dbEnabledRef.current, payload);
        response.status(201).json({
          success: true,
          persistence: dbEnabledRef.current ? "mongodb" : "memory",
          data,
        });
      } catch (error) {
        next(error);
      }
    },
  };
}
