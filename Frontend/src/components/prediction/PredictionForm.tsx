import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FiActivity, FiAlertTriangle, FiCheckCircle, FiLoader, FiRotateCcw } from "react-icons/fi";
import { predictSingle, type PatientInput, type PredictionResult } from "@/services/predictionService";
import { validatePatient, type ValidationIssue } from "@/utils/validation";

type FieldDef = {
  name: keyof PatientInput;
  label: string;
  type: "number" | "select";
  unit?: string;
  step?: string;
  options?: { value: string; label: string }[];
};

const fields: FieldDef[] = [
  { name: "time", label: "Time", unit: "days", type: "number" },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "C", label: "C — Censored" },
      { value: "CL", label: "CL — Censored due to transplant" },
      { value: "D", label: "D — Deceased" },
    ],
  },
  {
    name: "drug",
    label: "Treatment",
    type: "select",
    options: [
      { value: "D-penicillamine", label: "D-penicillamine" },
      { value: "Placebo", label: "Placebo" },
    ],
  },
  { name: "age", label: "Age", unit: "years", type: "number" },
  {
    name: "sex",
    label: "Sex",
    type: "select",
    options: [
      { value: "F", label: "Female" },
      { value: "M", label: "Male" },
    ],
  },
  { name: "ascites", label: "Ascites", type: "select" },
  { name: "hepatomegaly", label: "Hepatomegaly", type: "select" },
  { name: "spiders", label: "Spiders", type: "select" },
  {
    name: "edema",
    label: "Edema",
    type: "select",
    options: [
      { value: "N", label: "N — No edema" },
      { value: "S", label: "S — Edema, no diuretics" },
      { value: "Y", label: "Y — Edema despite therapy" },
    ],
  },
  { name: "bilirubin", label: "Bilirubin", unit: "mg/dL", type: "number", step: "0.1" },
  { name: "cholesterol", label: "Cholesterol", unit: "mg/dL", type: "number" },
  { name: "albumin", label: "Albumin", unit: "g/dL", type: "number", step: "0.01" },
  { name: "copper", label: "Copper", unit: "µg/day", type: "number" },
  { name: "alk_phos", label: "Alkaline Phosphatase", unit: "U/L", type: "number", step: "0.1" },
  { name: "sgot", label: "AST (SGOT)", unit: "U/mL", type: "number", step: "0.1" },
  { name: "tryglicerides", label: "Triglycerides", unit: "mg/dL", type: "number" },
  { name: "platelets", label: "Platelets", unit: "×10³/mL", type: "number" },
  { name: "prothrombin", label: "Prothrombin Time", unit: "s", type: "number", step: "0.1" },
];

const yesNo = [
  { value: "N", label: "No" },
  { value: "Y", label: "Yes" },
];

const defaults: PatientInput = {
  time: 1500,
  status: "C",
  drug: "D-penicillamine",
  age: 52,
  sex: "F",
  ascites: "N",
  hepatomegaly: "Y",
  spiders: "N",
  edema: "N",
  bilirubin: 1.4,
  cholesterol: 260,
  albumin: 3.5,
  copper: 65,
  alk_phos: 1250,
  sgot: 115,
  tryglicerides: 120,
  platelets: 250,
  prothrombin: 10.6,
};

export function PredictionForm() {
  const [values, setValues] = useState<PatientInput>(defaults);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationIssue[]>([]);
  const update = (name: keyof PatientInput, raw: string) => {
    const nextValues = { ...values, [name]: raw };
    setValues(nextValues);
    setResult(null);
    setError(null);
    setValidationErrors(validatePatient(nextValues as unknown as Record<string, unknown>).errors);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePatient(values as unknown as Record<string, unknown>);
    setValidationErrors(validation.errors);
    if (validation.errors.length) {
      setError(null);
      return;
    }
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await predictSingle(values);
      setResult(res);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Prediction failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const onReset = () => {
    setValues(defaults);
    setValidationErrors([]);
    setResult(null);
    setError(null);
  };

  const isAdvanced = result?.prediction === "Advanced";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-6 sm:p-8"
      >
        <h2 className="text-xl font-semibold">Patient clinical profile</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter the biochemical and demographic attributes for a single patient.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {fields.map((f) => (
            <div key={f.name} className="flex flex-col gap-1.5">
              <label htmlFor={f.name} className="text-xs font-semibold text-muted-foreground">
                {f.label}
                {f.unit && <span className="ml-1 font-normal opacity-70">({f.unit})</span>}
              </label>
              {f.type === "select" ? (
                <select
                  id={f.name}
                  value={String(values[f.name])}
                  onChange={(e) => update(f.name, e.target.value)}
                  aria-invalid={validationErrors.some((issue) => issue.column === f.name)}
                  className={`h-11 rounded-xl border bg-card px-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring/40 ${validationErrors.some((issue) => issue.column === f.name) ? "border-destructive" : "border-input"}`}
                >
                  {(f.options ?? yesNo).map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={f.name}
                  type="text"
                  inputMode="decimal"
                  step={f.step ?? "1"}
                  required
                  value={String(values[f.name])}
                  onChange={(e) => update(f.name, e.target.value)}
                  aria-invalid={validationErrors.some((issue) => issue.column === f.name)}
                  className={`h-11 rounded-xl border bg-card px-3 text-sm outline-none transition-shadow focus:ring-2 focus:ring-ring/40 ${validationErrors.some((issue) => issue.column === f.name) ? "border-destructive" : "border-input"}`}
                />
              )}
              {validationErrors.filter((issue) => issue.column === f.name).map((issue) => <span key={issue.reason} className="text-xs text-destructive">{issue.reason}</span>)}
            </div>
          ))}
        </div>

        {validationErrors.length > 0 && <div role="alert" className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm"><p className="font-semibold text-destructive">{validationErrors.some((issue) => issue.reason.startsWith("Enter the correct range values")) ? "Enter the correct range values." : "Please correct the invalid fields before predicting."}</p><ul className="mt-2 list-inside list-disc text-muted-foreground">{validationErrors.map((issue) => <li key={issue.column}>{fields.find((field) => field.name === issue.column)?.label ?? issue.column}: {issue.reason}</li>)}</ul></div>}

        <div className="mt-8 flex flex-wrap gap-3">
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] disabled:opacity-70"
          >
            {loading ? <FiLoader className="size-4 animate-spin" /> : <FiActivity className="size-4" />}
            {loading ? "Predicting…" : "Predict"}
          </motion.button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3 text-sm font-semibold transition-colors hover:border-primary/40"
          >
            <FiRotateCcw className="size-4" /> Reset
          </button>
        </div>
      </motion.form>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="glass flex flex-col items-center gap-4 rounded-3xl p-10 text-center"
            >
              <span className="size-12 animate-spin rounded-full border-4 border-primary/25 border-t-primary" />
              <p className="text-sm font-medium">Running Gradient Boosting inference…</p>
            </motion.div>
          )}

          {!loading && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className={`rounded-3xl border p-8 ${
                isAdvanced
                  ? "border-destructive/30 bg-destructive/10"
                  : "border-success/30 bg-success/10"
              }`}
            >
              <span
                className={`flex size-14 items-center justify-center rounded-2xl ${
                  isAdvanced ? "bg-destructive/15 text-destructive" : "bg-success/15 text-success"
                }`}
              >
                {isAdvanced ? (
                  <FiAlertTriangle className="size-6" />
                ) : (
                  <FiCheckCircle className="size-6" />
                )}
              </span>
              <p className="mt-5 text-xs font-semibold tracking-wide uppercase text-muted-foreground">
                Prediction
              </p>
              <h3
                className={`mt-1 text-2xl font-bold ${
                  isAdvanced ? "text-destructive" : "text-success"
                }`}
              >
                {isAdvanced ? "Advanced Stage" : "Early Stage"} Liver Cirrhosis
              </h3>

              <div className="mt-5">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Confidence</span>
                  <span className="font-semibold text-foreground">{result.confidence}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      isAdvanced ? "bg-destructive" : "bg-success"
                    }`}
                  />
                </div>
              </div>

              <p className="mt-6 text-xs font-semibold tracking-wide uppercase text-muted-foreground">
                Recommendation
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                {isAdvanced
                  ? "Immediate consultation with a liver specialist is recommended."
                  : "Regular monitoring and healthy lifestyle."}
              </p>

              <p className="mt-6 border-t border-border pt-4 text-[11px] leading-relaxed text-muted-foreground">{result.disclaimer}</p>
            </motion.div>
          )}

          {!loading && !result && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass rounded-3xl p-8 text-center"
            >
              <span className="gradient-brand mx-auto flex size-14 items-center justify-center rounded-2xl text-primary-foreground">
                <FiActivity className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">Awaiting patient data</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill the clinical form and run the model to see the predicted cirrhosis stage.
              </p>
              {error && <p className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
