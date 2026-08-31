import { createFileRoute } from "@tanstack/react-router";
import {
  FiTarget,
  FiActivity,
  FiUsers,
  FiShield,
  FiCpu,
  FiLayers,
  FiSliders,
  FiGitBranch,
  FiBarChart2,
  FiCloud,
  FiEye,
  FiSmartphone,
  FiHome,
  FiMail,
  FiDatabase,
  FiFilter,
  FiHash,
  FiTrendingUp,
  FiCheckCircle,
} from "react-icons/fi";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { GradientBlobs } from "@/components/ui-kit/GradientBlobs";
import { Reveal, SectionHeading } from "@/components/ui-kit/Reveal";
import { Workflow } from "@/components/home/Workflow";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Research — HepatoPredict AI" },
      {
        name: "description",
        content:
          "Overview, objectives, methodology, dataset, model performance and future scope of the IEEE liver cirrhosis staging research project.",
      },
      { property: "og:title", content: "About the Research — HepatoPredict AI" },
      {
        property: "og:description",
        content:
          "Methodology and results of a Gradient Boosting + SMOTE framework for liver cirrhosis stage prediction.",
      },
    ],
  }),
  component: About,
});

const objectives = [
  { icon: FiTarget, title: "Early diagnosis", text: "Detect cirrhosis progression before irreversible decompensation." },
  { icon: FiActivity, title: "Improve prediction accuracy", text: "Balance the dataset and tune boosting to raise reliability." },
  { icon: FiUsers, title: "Assist clinicians", text: "Provide interpretable decision support at the point of care." },
  { icon: FiShield, title: "Reduce healthcare risks", text: "Prioritise high-risk patients for specialist referral." },
];

const datasetRows = [
  ["Patient Records", "419"],
  ["Features", "20"],
  ["Prediction Type", "Binary Classification"],
  ["Target", "Stage"],
  ["Classes", "Early (Stage 1 & 2) · Advanced (Stage 3 & 4)"],
];

const modelCards = [
  { icon: FiCpu, title: "Gradient Boosting", text: "Sequential ensemble of shallow trees minimising log-loss." },
  { icon: FiLayers, title: "SMOTE", text: "Synthetic minority oversampling to balance stage distribution." },
  { icon: FiSliders, title: "Feature Scaling", text: "Standardisation of continuous biochemical markers." },
  { icon: FiGitBranch, title: "Train Test Split", text: "Stratified 80/20 split preserving class ratios." },
  { icon: FiBarChart2, title: "Performance Metrics", text: "Accuracy, precision, recall, F1 and ROC-AUC." },
];

const metrics = [
  { label: "Accuracy", value: 77.38 },
  { label: "Precision", value: 76.1 },
  { label: "Recall", value: 75.4 },
  { label: "F1 Score", value: 75.7 },
  { label: "ROC-AUC", value: 81.2 },
];

const futureScope = [
  { icon: FiCpu, title: "Deep Learning", text: "Tabular transformers and hybrid ensembles." },
  { icon: FiEye, title: "Explainable AI", text: "SHAP attributions for every prediction." },
  { icon: FiCloud, title: "Cloud Deployment", text: "Scalable inference API with monitoring." },
  { icon: FiHome, title: "Hospital Integration", text: "HL7 / FHIR connectivity with EHR systems." },
  { icon: FiSmartphone, title: "Mobile App", text: "Bedside screening for clinical teams." },
];

const workflowSteps = [
  { label: "Clinical Dataset", icon: FiDatabase },
  { label: "Missing Value Handling", icon: FiFilter },
  { label: "Encoding", icon: FiHash },
  { label: "Feature Scaling", icon: FiSliders },
  { label: "SMOTE", icon: FiLayers },
  { label: "Gradient Boosting", icon: FiCpu },
  { label: "Prediction", icon: FiTrendingUp },
  { label: "Early / Advanced Stage", icon: FiCheckCircle },
];

function About() {
  return (
    <div className="relative">
      <GradientBlobs />
      <Breadcrumbs />

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <header className="max-w-3xl">
          <span className="inline-flex rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            IEEE Research Project
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            A Machine Learning Framework for Early and Advanced Stage Prediction of{" "}
            <span className="gradient-text">Liver Cirrhosis</span>
          </h1>
        </header>

        <Reveal className="mt-10">
          <div className="glass rounded-3xl p-8">
            <h2 className="text-xl font-semibold">Project Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              This project proposes an AI-based framework for predicting Early and Advanced Liver
              Cirrhosis using Machine Learning. The framework uses clinical and biochemical patient
              information to assist healthcare professionals with early diagnosis.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Objectives" title="What the framework sets out to achieve" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {objectives.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.07}>
                <div className="glass h-full rounded-3xl p-6">
                  <span className="gradient-brand flex size-11 items-center justify-center rounded-2xl text-primary-foreground">
                    <o.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-3xl p-8">
              <h2 className="text-xl font-semibold">Problem Statement</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Medical diagnosis is difficult because datasets are imbalanced and disease
                progression is complex. This project uses SMOTE and Gradient Boosting to improve
                prediction performance.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glass h-full rounded-3xl p-8">
              <h2 className="text-xl font-semibold">Methodology</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Records are cleaned for missing values, categorical attributes are encoded and
                continuous markers standardised. SMOTE rebalances the stage distribution before a
                Gradient Boosting classifier is trained on a stratified split and evaluated with
                accuracy, precision, recall, F1 and ROC-AUC.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Dataset" title="Dataset information" align="left" />
          <Reveal className="mt-8">
            <div className="glass overflow-hidden rounded-3xl">
              <table className="w-full text-sm">
                <tbody>
                  {datasetRows.map(([k, v]) => (
                    <tr key={k} className="border-b border-border last:border-0">
                      <th className="w-1/3 bg-secondary/50 px-6 py-4 text-left font-semibold">{k}</th>
                      <td className="px-6 py-4 text-muted-foreground">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Workflow" title="End-to-end research pipeline" />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.slice(0, 4).map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="glass flex h-full items-center gap-3 rounded-2xl p-5">
                <span className="gradient-brand flex size-9 shrink-0 items-center justify-center rounded-xl text-primary-foreground">
                  <s.icon className="size-4" />
                </span>
                <span className="text-sm font-semibold">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-3">
          <Workflow steps={workflowSteps.slice(4)} />
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Model" title="Machine learning model" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modelCards.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.06}>
                <div className="glass h-full rounded-3xl p-6">
                  <span className="gradient-brand flex size-11 items-center justify-center rounded-2xl text-primary-foreground">
                    <m.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="glass flex h-full flex-col items-center justify-center rounded-3xl p-10 text-center">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Overall accuracy</p>
              <p className="gradient-text mt-2 text-5xl font-bold">77.38%</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Gradient Boosting with SMOTE-balanced training data.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glass h-full rounded-3xl p-8">
              <h2 className="text-xl font-semibold">Performance metrics</h2>
              <ul className="mt-6 space-y-5">
                {metrics.map((m) => (
                  <li key={m.label}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{m.label}</span>
                      <span className="text-muted-foreground">{m.value}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="gradient-brand h-full rounded-full transition-[width] duration-1000"
                        style={{ width: `${m.value}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Future scope" title="Where the research goes next" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {futureScope.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <div className="glass h-full rounded-3xl p-6">
                  <span className="gradient-brand flex size-11 items-center justify-center rounded-2xl text-primary-foreground">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold">{f.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="glass flex flex-col items-center gap-4 rounded-4xl p-10 text-center">
              <span className="gradient-brand flex size-12 items-center justify-center rounded-2xl text-primary-foreground">
                <FiMail className="size-5" />
              </span>
              <h2 className="text-2xl font-bold">Contact the research team</h2>
              <p className="max-w-lg text-sm text-muted-foreground">
                For collaboration, dataset access or clinical validation enquiries, reach out to the
                authors of this IEEE research project.
              </p>
              <a
                href="mailto:research@hepatopredict.ai"
                className="gradient-brand rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
              >
                research@hepatopredict.ai
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
