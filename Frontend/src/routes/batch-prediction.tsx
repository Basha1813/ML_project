import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientBlobs } from "@/components/ui-kit/GradientBlobs";
import { BatchUploader } from "@/components/prediction/BatchUploader";

export const Route = createFileRoute("/batch-prediction")({
  head: () => ({
    meta: [
      { title: "Batch Prediction — HepatoPredict AI" },
      {
        name: "description",
        content:
          "Upload a CSV or Excel cohort file and score every patient record for early or advanced liver cirrhosis in one pass.",
      },
      { property: "og:title", content: "Batch Prediction — HepatoPredict AI" },
      {
        property: "og:description",
        content: "Score entire patient cohorts for liver cirrhosis staging and export the results.",
      },
    ],
  }),
  component: BatchPrediction,
});

function BatchPrediction() {
  return (
    <div className="relative">
      <GradientBlobs />
      <Breadcrumbs />
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
        <header className="max-w-2xl">
          <span className="inline-flex rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Batch Prediction
          </span>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
            Score an entire <span className="gradient-text">patient cohort</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Upload a structured dataset and receive per-patient stage predictions with confidence
            scores, searchable results and CSV export.
          </p>
        </header>

        <div className="mt-10">
          <BatchUploader />
        </div>
      </section>
    </div>
  );
}
