import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  FiCpu,
  FiLayers,
  FiActivity,
  FiZap,
  FiArrowRight,
  FiDatabase,
  FiFilter,
  FiTrendingUp,
  FiCheckCircle,
} from "react-icons/fi";
import { Hero } from "@/components/home/Hero";
import { FeatureCard } from "@/components/home/FeatureCard";
import { Stats } from "@/components/home/Stats";
import { Workflow } from "@/components/home/Workflow";
import { SectionHeading, Reveal } from "@/components/ui-kit/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HepatoPredict AI — Liver Cirrhosis Stage Prediction" },
      {
        name: "description",
        content:
          "AI powered liver cirrhosis prediction using Gradient Boosting and SMOTE. Predict early or advanced stage from clinical and biochemical patient data.",
      },
      { property: "og:title", content: "HepatoPredict AI — Liver Cirrhosis Stage Prediction" },
      {
        property: "og:description",
        content:
          "Machine learning framework for early and advanced stage prediction of liver cirrhosis.",
      },
    ],
  }),
  component: Home,
});

const features = [
  {
    icon: FiCpu,
    title: "Machine Learning Prediction",
    description: "Predict liver disease stage using Gradient Boosting.",
  },
  {
    icon: FiLayers,
    title: "SMOTE Data Balancing",
    description: "Balanced dataset improves prediction reliability.",
  },
  {
    icon: FiActivity,
    title: "Clinical Data Analysis",
    description: "Supports prediction using biochemical and demographic attributes.",
  },
  {
    icon: FiZap,
    title: "Fast Predictions",
    description: "Instant predictions with high accuracy.",
  },
];

const steps = [
  { label: "Clinical Data", icon: FiDatabase },
  { label: "Preprocessing", icon: FiFilter },
  { label: "SMOTE", icon: FiLayers },
  { label: "Gradient Boosting", icon: FiCpu },
  { label: "Prediction", icon: FiTrendingUp },
  { label: "Early / Advanced Stage", icon: FiCheckCircle },
];

function Home() {
  return (
    <>
      <Hero />

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Capabilities"
            title="Built for clinical decision support"
            subtitle="A complete machine learning pipeline turning routine liver panel results into an interpretable stage prediction."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Stats />

      <section className="section-pad relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Pipeline"
            title="From clinical record to staged prediction"
            subtitle="Every patient record travels through the same reproducible research workflow."
          />
          <div className="mt-12">
            <Workflow steps={steps} />
          </div>

          <Reveal className="mt-16">
            <div className="glass flex flex-col items-center gap-6 rounded-4xl px-8 py-12 text-center">
              <h3 className="max-w-2xl text-2xl font-bold sm:text-3xl">
                Ready to evaluate a patient profile?
              </h3>
              <p className="max-w-xl text-sm text-muted-foreground">
                Run a single prediction in seconds, or upload an entire cohort for batch scoring.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/single-prediction"
                  className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
                >
                  Start Prediction
                  <FiArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/batch-prediction"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold"
                >
                  Batch Prediction
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
        <motion.div
          aria-hidden
          className="animate-blob absolute -right-32 top-1/3 -z-10 size-96 rounded-full bg-accent/25 blur-[120px]"
        />
      </section>
    </>
  );
}
