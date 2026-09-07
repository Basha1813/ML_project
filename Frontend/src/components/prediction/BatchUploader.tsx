import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiFileText,
  FiLoader,
  FiSearch,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";
import { downloadBatch, getSampleDataset, predictBatch, type BatchRow } from "@/services/predictionService";
import { parseDelimited } from "@/utils/dataset";

const PAGE_SIZE = 8;

export function BatchUploader() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [results, setResults] = useState<BatchRow[]>([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const accept = ".csv,.xlsx";

  const handleFile = async (f: File) => {
    const name = f.name.toLowerCase();
    if (!/\.(csv|tsv|txt|xlsx|xls)$/.test(name)) {
      toast.error("Please upload a CSV or Excel file.");
      return;
    }
    if (/\.(xlsx|xls)$/.test(name) && f.size === 0) {
      toast.error("Excel parsing runs on the backend — please export to CSV for in-browser preview.");
      return;
    }
    if (f.size === 0 || f.size > 5 * 1024 * 1024) {
      toast.error("Choose a non-empty CSV or XLSX file no larger than 5 MB.");
      return;
    }
    const text = await f.text();
    const parsed = /\.(xlsx|xls)$/.test(name) ? [{}] : parseDelimited(text);
    if (!parsed.length) {
      toast.error("No data rows found in that file.");
      return;
    }
    setFile(f);
    setRows(parsed);
    setResults([]);
    setPage(1);
    toast.success(`${f.name} loaded — ${parsed.length} records ready`);
  };

  const runPrediction = async () => {
    if (!rows.length) {
      toast.error("Upload a dataset first.");
      return;
    }
    setLoading(true);
    setProgress(8);
    const timer = setInterval(() => setProgress((p) => Math.min(p + 7, 92)), 120);
    try {
      if (!file) throw new Error("No file selected");
      const res = await predictBatch(file);
      setResults(res);
      setPage(1);
      toast.success(`Predicted ${res.length} patient records`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Batch prediction failed.");
    } finally {
      clearInterval(timer);
      setProgress(100);
      setLoading(false);
      setTimeout(() => setProgress(0), 800);
    }
  };

  const filtered = useMemo(
    () =>
      results.filter(
        (r) =>
          r.id.toLowerCase().includes(query.toLowerCase()) ||
          r.prediction.toLowerCase().includes(query.toLowerCase()),
      ),
    [results, query],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const exportCsv = async () => {
    if (!file || !results.length) return;
    try { await downloadBatch(file, "csv"); toast.success("Results downloaded"); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Results download failed."); }
  };

  const loadSample = async () => {
    try { await handleFile(await getSampleDataset()); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not load the sample dataset."); }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) void handleFile(f);
        }}
        className={`glass rounded-3xl border-2 border-dashed p-10 text-center transition-colors ${
          dragging ? "border-primary bg-primary/5" : "border-border"
        }`}
      >
        <span className="gradient-brand mx-auto flex size-16 items-center justify-center rounded-3xl text-primary-foreground shadow-[var(--shadow-glow)]">
          <FiUploadCloud className="size-7" />
        </span>
        <h2 className="mt-5 text-lg font-semibold">Drag & drop your patient dataset</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Supported formats: CSV, Excel (.xlsx / .xls). Maximum recommended size 5 MB.
        </p>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
          }}
        />

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="gradient-brand rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Upload File
          </button>
          <button
            type="button"
            onClick={runPrediction}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/40 disabled:opacity-60"
          >
            {loading && <FiLoader className="size-4 animate-spin" />} Predict
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={!results.length}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/40 disabled:opacity-50"
          >
            <FiDownload className="size-4" /> Download Results
          </button>
        </div>

        <AnimatePresence>
          {file && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto mt-6 flex max-w-md items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-left"
            >
              <FiFileText className="size-5 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {rows.length} records · {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <button
                type="button"
                aria-label="Remove file"
                onClick={() => {
                  setFile(null);
                  setRows([]);
                  setResults([]);
                }}
                className="text-muted-foreground transition-colors hover:text-destructive"
              >
                <FiX className="size-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {progress > 0 && (
          <div className="mx-auto mt-6 max-w-md">
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                className="gradient-brand h-full rounded-full"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Processing records… {progress}%</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            void loadSample();
          }}
          className="mt-6 text-xs font-semibold text-primary underline-offset-4 hover:underline"
        >
          Or load the sample dataset instead
        </button>
      </motion.div>

      <AnimatePresence>
        {results.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass overflow-hidden rounded-3xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-6">
              <div>
                <h3 className="text-lg font-semibold">Prediction results</h3>
                <p className="text-sm text-muted-foreground">{filtered.length} records</p>
              </div>
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search patient or class"
                  className="h-11 w-64 rounded-xl border border-input bg-card pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Patient ID</th>
                    <th className="px-6 py-3 font-semibold">Prediction</th>
                    <th className="px-6 py-3 font-semibold">Confidence</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((r) => (
                    <tr key={r.id} className="border-t border-border transition-colors hover:bg-secondary/40">
                      <td className="px-6 py-3 font-medium">{r.id}</td>
                      <td className="px-6 py-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            r.prediction === "Advanced"
                              ? "bg-destructive/12 text-destructive"
                              : "bg-success/12 text-success"
                          }`}
                        >
                          {r.prediction} Stage
                        </span>
                      </td>
                      <td className="px-6 py-3 text-muted-foreground">{r.confidence}%</td>
                      <td className="px-6 py-3 text-muted-foreground">{r.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-border p-4">
              <span className="text-xs text-muted-foreground">
                Page {page} of {pageCount}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-card disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <FiChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  disabled={page === pageCount}
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-card disabled:opacity-40"
                  aria-label="Next page"
                >
                  <FiChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
