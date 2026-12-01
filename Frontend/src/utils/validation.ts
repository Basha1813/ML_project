export const numericRanges: Record<string, [number, number]> = {
  time: [41, 4795], age: [26.28, 100], bilirubin: [0.3, 28], cholesterol: [120, 1775],
  albumin: [1.96, 4.64], copper: [4, 588], alk_phos: [289, 13862.4], sgot: [26.35, 457.25],
  tryglicerides: [33, 598], platelets: [62, 721], prothrombin: [9, 18],
};

export type ValidationIssue = { column: string; value: unknown; reason: string };
export function validatePatient(values: Record<string, unknown>) {
  const errors: ValidationIssue[] = [];
  const categorical: Record<string, string[]> = {
    status: ["C", "CL", "D"], drug: ["D-penicillamine", "Placebo"], sex: ["F", "M"],
    ascites: ["N", "Y"], hepatomegaly: ["N", "Y"], spiders: ["N", "Y"], edema: ["N", "S", "Y"],
  };
  for (const [key, range] of Object.entries(numericRanges)) {
    const raw = values[key];
    if (raw === "" || raw === null || raw === undefined) { errors.push({ column: key, value: raw, reason: "Required value is missing." }); continue; }
    if (typeof raw !== "number" && (typeof raw !== "string" || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw.trim()))) {
      errors.push({ column: key, value: raw, reason: "Enter a valid number." }); continue;
    }
    const number = Number(raw);
    if (!Number.isFinite(number)) { errors.push({ column: key, value: raw, reason: "Value must be finite." }); continue; }
    if (number < range[0] || number > range[1]) errors.push({ column: key, value: raw, reason: `Enter the correct range values (${range[0]}–${range[1]}).` });
  }
  for (const [key, accepted] of Object.entries(categorical)) {
    const value = String(values[key] ?? "");
    if (!value) errors.push({ column: key, value, reason: "Required value is missing." });
    else if (!accepted.includes(value)) errors.push({ column: key, value, reason: "Unsupported category." });
  }
  return { errors };
}
