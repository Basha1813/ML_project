import axios from "axios";

const configuredUrl = (import.meta.env["VITE_API_URL"] as string | undefined)?.replace(/\/$/, "");
export const API_BASE_URL = configuredUrl ? `${configuredUrl}/api` : "/api";

export const API_ENDPOINTS = {
  predict: "/predict",
  predictBatch: "/predict-batch",
  validateBatch: "/validate-batch",
  datasetInfo: "/dataset-info",
  modelInfo: "/model-info",
  health: "/health",
  sampleDataset: "/sample-dataset",
} as const;

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});
