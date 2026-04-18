import { Portfolio } from "../models/Portfolio.js";
import { defaultPortfolio } from "../data/defaultPortfolio.js";

let memoryPortfolio = structuredClone(defaultPortfolio);

async function getDbPortfolio() {
  const document = await Portfolio.findOne().lean();

  if (document) {
    const { _id, createdAt, updatedAt, __v, ...portfolio } = document;
    return portfolio;
  }

  const created = await Portfolio.create(defaultPortfolio);
  const leanCreated = created.toObject();
  const { _id, createdAt, updatedAt, __v, ...portfolio } = leanCreated;
  return portfolio;
}

export async function getPortfolioContent(dbEnabled) {
  if (!dbEnabled) {
    return memoryPortfolio;
  }

  return getDbPortfolio();
}

export async function replacePortfolioContent(dbEnabled, payload) {
  if (!dbEnabled) {
    memoryPortfolio = payload;
    return memoryPortfolio;
  }

  const existing = await Portfolio.findOne();

  if (!existing) {
    const created = await Portfolio.create(payload);
    const { _id, createdAt, updatedAt, __v, ...portfolio } = created.toObject();
    return portfolio;
  }

  existing.set(payload);
  await existing.save();
  const { _id, createdAt, updatedAt, __v, ...portfolio } = existing.toObject();
  return portfolio;
}

export async function appendCustomPage(dbEnabled, payload) {
  if (!dbEnabled) {
    memoryPortfolio = {
      ...memoryPortfolio,
      customPages: [...memoryPortfolio.customPages, payload],
    };
    return memoryPortfolio;
  }

  const existing = await Portfolio.findOne();

  if (!existing) {
    const created = await Portfolio.create({
      ...defaultPortfolio,
      customPages: [...defaultPortfolio.customPages, payload],
    });
    const { _id, createdAt, updatedAt, __v, ...portfolio } = created.toObject();
    return portfolio;
  }

  existing.customPages.push(payload);
  await existing.save();
  const { _id, createdAt, updatedAt, __v, ...portfolio } = existing.toObject();
  return portfolio;
}
