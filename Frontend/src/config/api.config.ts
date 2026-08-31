import axios from "axios";

export const API_BASE_URL = (import.meta.env["VITE_API_BASE_URL"] as string) || "/api";

export const API_ENDPOINTS = {
  predict: "/predict",
  predictBatch: "/predict-batch",
  sampleDataset: "/sample-dataset",
} as const;

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});
