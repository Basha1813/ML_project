import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientBlobs } from "@/components/ui-kit/GradientBlobs";
import { PredictionForm } from "@/components/prediction/PredictionForm";

export const Route = createFileRoute("/single-prediction")({
  head: () => ({
    meta: [
      { title: "Single Patient Prediction — HepatoPredict AI" },
      {
        name: "description",
        content:
          "Enter one patient's clinical and biochemical attributes to predict early or advanced stage liver cirrhosis instantly.",
      },
      { property: "og:title", content: "Single Patient Prediction — HepatoPredict AI" },
      {
        property: "og:description",
        content: "Predict liver cirrhosis stage for a single patient using our Gradient Boosting model.",
      },
    ],
  }),
  component: SinglePrediction,
});

function SinglePrediction() {
  return (
    <div className="relative">
      <GradientBlobs />
      <Breadcrumbs />
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6">
        <header className="max-w-2xl">
          <span className="inline-flex rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Single Prediction
          </span>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
            Predict the cirrhosis stage of <span className="gradient-text">one patient</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Provide the 18 clinical attributes below. The model returns an Early Stage (Stage 1 & 2)
            or Advanced Stage (Stage 3 & 4) classification with a confidence score.
          </p>
        </header>

        <div className="mt-10">
          <PredictionForm />
        </div>
      </section>
    </div>
  );
}
