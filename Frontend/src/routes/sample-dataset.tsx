import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { FiDownload, FiFileText, FiGrid } from "react-icons/fi";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientBlobs } from "@/components/ui-kit/GradientBlobs";
import { Reveal } from "@/components/ui-kit/Reveal";
import { downloadFile, SAMPLE_HEADERS, SAMPLE_ROWS, toCsv } from "@/utils/dataset";

export const Route = createFileRoute("/sample-dataset")({
  head: () => ({
    meta: [
      { title: "Sample Dataset — HepatoPredict AI" },
      {
        name: "description",
        content:
          "Download a ready-to-use sample liver cirrhosis dataset template with the exact columns required for batch prediction.",
      },
      { property: "og:title", content: "Sample Dataset — HepatoPredict AI" },
      {
        property: "og:description",
        content: "Preview and download the sample patient dataset used by the prediction model.",
      },
    ],
  }),
  component: SampleDataset,
});

const steps = [
  { step: "Step 1", text: "Download sample dataset." },
  { step: "Step 2", text: "Fill patient information." },
  { step: "Step 3", text: "Upload the dataset." },
  { step: "Step 4", text: "Get predictions." },
];

function SampleDataset() {
  const csv = () => toCsv(SAMPLE_HEADERS, SAMPLE_ROWS);

  const downloadCsv = () => {
    downloadFile(csv(), "liver_cirrhosis_sample.csv", "text/csv;charset=utf-8");
    toast.success("Sample CSV downloaded");
  };

  const downloadExcel = () => {
    const html = `<table><tr>${SAMPLE_HEADERS.map((h) => `<th>${h}</th>`).join("")}</tr>${SAMPLE_ROWS.map(
      (r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`,
    ).join("")}</table>`;
    downloadFile(html, "liver_cirrhosis_sample.xls", "application/vnd.ms-excel");
    toast.success("Sample Excel downloaded");
  };

  return (
    <div className="relative">
      <GradientBlobs />
      <Breadcrumbs />
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6">
        <header className="max-w-2xl">
          <span className="inline-flex rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Sample Dataset
          </span>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
            Start from a <span className="gradient-text">validated template</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            The sample file mirrors the column names, order and encodings expected by the trained
            model, so batch uploads work on the first attempt.
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: FiGrid, label: "Records", value: "419 in full dataset" },
            { icon: FiFileText, label: "Columns", value: "20 clinical features" },
            { icon: FiDownload, label: "Formats", value: "CSV and Excel" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass rounded-3xl p-6">
              <span className="gradient-brand flex size-11 items-center justify-center rounded-2xl text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
              <p className="text-base font-semibold">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={downloadCsv}
            className="gradient-brand inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
          >
            <FiDownload className="size-4" /> Download CSV
          </button>
          <button
            type="button"
            onClick={downloadExcel}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/40"
          >
            <FiDownload className="size-4" /> Download Excel
          </button>
        </div>

        <Reveal className="mt-12">
          <div className="glass overflow-hidden rounded-3xl">
            <div className="border-b border-border p-6">
              <h2 className="text-lg font-semibold">Dataset preview</h2>
              <p className="text-sm text-muted-foreground">First 10 rows of the sample file.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    {SAMPLE_HEADERS.map((h) => (
                      <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_ROWS.map((row) => (
                    <tr
                      key={row[0]}
                      className="border-t border-border transition-colors hover:bg-secondary/40"
                    >
                      {row.map((cell, i) => (
                        <td
                          key={i}
                          className={`whitespace-nowrap px-4 py-3 ${
                            i === 0 ? "font-medium" : "text-muted-foreground"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          <h2 className="text-2xl font-bold">Instructions</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.08}>
                <div className="glass h-full rounded-3xl p-6">
                  <span className="gradient-text text-3xl font-bold">{i + 1}</span>
                  <p className="mt-3 text-sm font-semibold">{s.step}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
