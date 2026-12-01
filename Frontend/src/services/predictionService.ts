import axios from "axios";
import { api, API_ENDPOINTS } from "@/config/api.config";

export type PatientInput = { time: number | string; status: string; drug: string; age: number | string; sex: string; ascites: string; hepatomegaly: string; spiders: string; edema: string; bilirubin: number | string; cholesterol: number | string; albumin: number | string; copper: number | string; alk_phos: number | string; sgot: number | string; tryglicerides: number | string; platelets: number | string; prothrombin: number | string };
export type PredictionClass = "Early" | "Advanced";
export type PredictionResult = { prediction: PredictionClass; confidence: number; disclaimer: string };
export type BatchRow = { id: string; prediction: PredictionClass; confidence: number; status: string };
export type BatchValidationIssue = { row?: number | string; column: string; value: unknown; reason: string };
export type BatchValidationReport = { total_rows: number; valid_rows: number; errors: BatchValidationIssue[]; warnings: BatchValidationIssue[]; structure_errors: string[]; missing_columns: string[]; unexpected_columns: string[] };
export class ApiError extends Error {}

const STATUS_CODES: Record<string, string> = { C: "0", CL: "1", D: "2" };
const TREATMENT_CODES: Record<string, string> = { "D-penicillamine": "1", Placebo: "2" };
const BINARY_CODES: Record<string, string> = { N: "0", Y: "1" };
const EDEMA_CODES: Record<string, string> = { N: "0", S: "0.5", Y: "1" };

function datasetCode(value: string, codes: Record<string, string>): string {
  return codes[value] ?? value;
}

function errorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return "The prediction server returned an unexpected response.";
  if (!error.response) return "Unable to connect to the prediction server. Please make sure the backend is running.";
  const detail = error.response.data?.error ?? error.response.data?.detail;
  if (typeof detail === "string") return detail;
  if (detail && typeof detail === "object") {
    const message = (detail as { message?: unknown }).message;
    if (typeof message === "string") return message;
    const errors = (detail as { errors?: unknown }).errors;
    if (Array.isArray(errors) && errors.length) return errors.map((item) => `${item.column ?? "Field"}: ${item.reason ?? "Invalid value"}`).join("; ");
  }
  return "The prediction server could not process this request.";
}
function fail(error: unknown): never { throw new ApiError(errorMessage(error)); }

export async function predictSingle(payload: PatientInput): Promise<PredictionResult> {
  try {
    const { data } = await api.post(API_ENDPOINTS.predict, {
      time: Number(payload.time), status: datasetCode(payload.status, STATUS_CODES), trt: datasetCode(payload.drug, TREATMENT_CODES), age: Number(payload.age), sex: payload.sex.toLowerCase(),
      ascites: datasetCode(payload.ascites, BINARY_CODES), hepato: datasetCode(payload.hepatomegaly, BINARY_CODES), spiders: datasetCode(payload.spiders, BINARY_CODES), edema: datasetCode(payload.edema, EDEMA_CODES),
      bili: Number(payload.bilirubin), chol: Number(payload.cholesterol), albumin: Number(payload.albumin), copper: Number(payload.copper),
      "alk.phos": Number(payload.alk_phos), ast: Number(payload.sgot), trig: Number(payload.tryglicerides), platelet: Number(payload.platelets), protime: Number(payload.prothrombin),
    });
    if (!data?.success) throw new Error("Invalid prediction response.");
    return { prediction: String(data.stage).toLowerCase().includes("advanced") ? "Advanced" : "Early", confidence: Number(data.confidence), disclaimer: String(data.disclaimer ?? "This prediction is intended for research and decision-support purposes only and should not replace professional medical diagnosis.") };
  } catch (error) { return fail(error); }
}

export async function validateBatch(file: File): Promise<BatchValidationReport> {
  const form = new FormData(); form.append("file", file);
  try { return (await api.post("/validate-batch", form, { headers: { "Content-Type": "multipart/form-data" } })).data; }
  catch (error) { return fail(error); }
}

export async function predictBatch(file: File): Promise<BatchRow[]> {
  try {
    const form = new FormData(); form.append("file", file);
    const { data } = await api.post(API_ENDPOINTS.predictBatch, form, { headers: { "Content-Type": "multipart/form-data" } });
    if (!data?.success || !Array.isArray(data.results)) throw new Error("Invalid batch prediction response.");
    return data.results.map((row: Record<string, unknown>, index: number) => ({ id: String(row.id ?? row["Patient ID"] ?? index + 1), prediction: String(row["Predicted Stage"] ?? "").toLowerCase().includes("advanced") ? "Advanced" : "Early", confidence: Number(String(row.Confidence ?? 0).replace("%", "")), status: "Completed" }));
  } catch (error) { return fail(error); }
}

export async function downloadBatch(file: File, format: "csv" | "xlsx") {
  try {
    const form = new FormData(); form.append("file", file);
    const response = await api.post(`${API_ENDPOINTS.predictBatch}/download?format=${format}`, form, { responseType: "blob" });
    const url = URL.createObjectURL(response.data); const link = document.createElement("a"); link.href = url; link.download = `cirrhosis-batch-predictions.${format}`; link.click(); URL.revokeObjectURL(url);
  } catch (error) { return fail(error); }
}

export async function getSampleDataset(): Promise<File> {
  try { const response = await api.get(API_ENDPOINTS.sampleDataset, { responseType: "blob" }); return new File([response.data], "sample_dataset.csv", { type: "text/csv" }); }
  catch (error) { return fail(error); }
}
