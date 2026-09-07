import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { FiDownload, FiFileText, FiGrid } from "react-icons/fi";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientBlobs } from "@/components/ui-kit/GradientBlobs";
import { Reveal } from "@/components/ui-kit/Reveal";
import { getSampleDataset } from "@/services/predictionService";
import { parseDelimited } from "@/utils/dataset";

export const Route = createFileRoute("/sample-dataset")({ component: SampleDataset });

const steps = ["Download the dataset-derived sample.", "Fill patient information using the exact PBC headers.", "Upload the CSV or XLSX file.", "Get model predictions and download results."];

function SampleDataset() {
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const headers = rows[0] ? Object.keys(rows[0]) : [];
  useEffect(() => {
    getSampleDataset().then(async (file) => setRows(parseDelimited(await file.text()).slice(0, 10))).catch((error: Error) => toast.error(error.message));
  }, []);
  const download = async () => {
    try {
      const file = await getSampleDataset(); const url = URL.createObjectURL(file); const link = document.createElement("a");
      link.href = url; link.download = file.name; link.click(); URL.revokeObjectURL(url); toast.success("Sample CSV downloaded");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Sample download failed."); }
  };
  return <div className="relative"><GradientBlobs /><Breadcrumbs />
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6">
      <header className="max-w-2xl"><span className="inline-flex rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">Sample Dataset</span><h1 className="mt-4 text-3xl font-bold sm:text-4xl">Start from a <span className="gradient-text">validated template</span></h1><p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">This file is generated from the project dataset during model training and uses the exact columns required by the backend.</p></header>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{[{ icon: FiGrid, label: "Preview", value: "First 10 project records" }, { icon: FiFileText, label: "Columns", value: "PBC model input fields" }, { icon: FiDownload, label: "Format", value: "CSV" }].map(({ icon: Icon, label, value }) => <div key={label} className="glass rounded-3xl p-6"><span className="gradient-brand flex size-11 items-center justify-center rounded-2xl text-primary-foreground"><Icon className="size-5" /></span><p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">{label}</p><p className="text-base font-semibold">{value}</p></div>)}</div>
      <button type="button" onClick={() => void download()} className="gradient-brand mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"><FiDownload className="size-4" /> Download CSV</button>
      <Reveal className="mt-12"><div className="glass overflow-hidden rounded-3xl"><div className="border-b border-border p-6"><h2 className="text-lg font-semibold">Dataset preview</h2><p className="text-sm text-muted-foreground">First 10 rows of the dataset-derived sample.</p></div><div className="overflow-x-auto"><table className="w-full min-w-[1100px] text-sm"><thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground"><tr>{headers.map((header) => <th key={header} className="whitespace-nowrap px-4 py-3 font-semibold">{header}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index} className="border-t border-border">{headers.map((header) => <td key={header} className="whitespace-nowrap px-4 py-3 text-muted-foreground">{row[header]}</td>)}</tr>)}</tbody></table>{!rows.length && <p className="p-6 text-sm text-muted-foreground">Loading sample data…</p>}</div></div></Reveal>
      <div className="mt-14"><h2 className="text-2xl font-bold">Instructions</h2><div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{steps.map((text, index) => <div key={text} className="glass rounded-3xl p-6"><span className="gradient-text text-3xl font-bold">{index + 1}</span><p className="mt-3 text-sm">{text}</p></div>)}</div></div>
    </section></div>;
}
