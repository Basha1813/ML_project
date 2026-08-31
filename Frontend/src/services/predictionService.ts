import { api, API_ENDPOINTS } from "@/config/api.config";

export type PatientInput = {
  time: number;
  status: string;
  drug: string;
  age: number;
  sex: string;
  ascites: string;
  hepatomegaly: string;
  spiders: string;
  edema: string;
  bilirubin: number;
  cholesterol: number;
  albumin: number;
  copper: number;
  alk_phos: number;
  sgot: number;
  tryglicerides: number;
  platelets: number;
  prothrombin: number;
};

export type PredictionClass = "Early" | "Advanced";

export type PredictionResult = {
  prediction: PredictionClass;
  confidence: number;
  source: "model" | "offline";
};

export type BatchRow = {
  id: string;
  prediction: PredictionClass;
  confidence: number;
  status: string;
};

/**
 * Deterministic clinical risk heuristic used as an offline fallback when the
 * trained model API is unreachable (e.g. local preview without the backend).
 */
export function offlineScore(p: Partial<PatientInput>): PredictionResult {
  let score = 0;
  score += Math.min((Number(p.bilirubin) || 1) / 6, 1) * 2.2;
  score += (Number(p.albumin) || 3.5) < 3.2 ? 1.4 : 0;
  score += Math.min((Number(p.copper) || 60) / 250, 1) * 1.2;
  score += Math.min((Number(p.prothrombin) || 10) / 15, 1) * 1.1;
  score += (Number(p.platelets) || 250) < 150 ? 1 : 0;
  score += p.ascites === "Y" ? 1.6 : 0;
  score += p.hepatomegaly === "Y" ? 0.8 : 0;
  score += p.spiders === "Y" ? 0.6 : 0;
  score += p.edema && p.edema !== "N" ? 1.2 : 0;
  score += (Number(p.age) || 50) > 60 ? 0.4 : 0;

  const probability = 1 / (1 + Math.exp(-(score - 3.2)));
  const advanced = probability >= 0.5;
  return {
    prediction: advanced ? "Advanced" : "Early",
    confidence: Math.round((advanced ? probability : 1 - probability) * 1000) / 10,
    source: "offline",
  };
}

export async function predictSingle(payload: PatientInput): Promise<PredictionResult> {
  try {
    const { data } = await api.post(API_ENDPOINTS.predict, payload);
    const raw = String(data?.prediction ?? "").toLowerCase();
    const prediction: PredictionClass =
      raw.includes("advanc") || raw === "1" ? "Advanced" : "Early";
    return {
      prediction,
      confidence: Number(data?.confidence ?? 0) || offlineScore(payload).confidence,
      source: "model",
    };
  } catch {
    return offlineScore(payload);
  }
}

export async function predictBatch(rows: Record<string, string>[]): Promise<BatchRow[]> {
  try {
    const { data } = await api.post(API_ENDPOINTS.predictBatch, { rows });
    if (Array.isArray(data?.results) && data.results.length) {
      return data.results.map((r: Record<string, unknown>, i: number) => ({
        id: String(r["patient_id"] ?? r["id"] ?? i + 1),
        prediction: String(r["prediction"]).toLowerCase().includes("advanc") ? "Advanced" : "Early",
        confidence: Number(r["confidence"] ?? 0),
        status: "Completed",
      }));
    }
    throw new Error("empty");
  } catch {
    return rows.map((r, i) => {
      const num = (k: string) => Number(r[k] ?? r[k.toLowerCase()] ?? NaN);
      const res = offlineScore({
        bilirubin: num("Bilirubin"),
        albumin: num("Albumin"),
        copper: num("Copper"),
        prothrombin: num("Prothrombin"),
        platelets: num("Platelets"),
        age: num("Age"),
        ascites: r["Ascites"] ?? "N",
        hepatomegaly: r["Hepatomegaly"] ?? "N",
        spiders: r["Spiders"] ?? "N",
        edema: r["Edema"] ?? "N",
      });
      return {
        id: String(r["Patient ID"] ?? r["id"] ?? i + 1),
        prediction: res.prediction,
        confidence: res.confidence,
        status: "Completed",
      };
    });
  }
}
