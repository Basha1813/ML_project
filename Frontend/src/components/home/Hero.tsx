import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { FiArrowRight, FiShield, FiZap } from "react-icons/fi";
import heroImage from "@/assets/hero-liver-ai.png";
import { GradientBlobs } from "@/components/ui-kit/GradientBlobs";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <GradientBlobs />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-2 lg:pb-24 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur">
            <FiShield className="size-3.5" /> IEEE Research Project · Clinical ML
          </span>

          <h1 className="mt-6 text-4xl leading-[1.08] font-bold sm:text-5xl lg:text-6xl">
            AI Powered <span className="gradient-text">Liver Cirrhosis</span> Prediction
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Early diagnosis using Machine Learning helps improve treatment outcomes and supports
            clinicians in making accurate healthcare decisions.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/single-prediction"
              className="gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
            >
              Start Prediction
              <FiArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary/40"
            >
              Learn More
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <FiZap className="size-4 text-accent" /> Instant inference
            </span>
            <span className="inline-flex items-center gap-2">
              <FiShield className="size-4 text-primary" /> 77.38% accuracy
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="glass animate-float rounded-4xl p-6 sm:p-10">
            <img
              src={heroImage}
              alt="Illustration of a liver analysed by an AI model"
              width={1024}
              height={1024}
              className="mx-auto w-full max-w-md drop-shadow-2xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass absolute -bottom-6 left-0 rounded-2xl px-5 py-4 sm:left-6"
          >
            <p className="text-xs text-muted-foreground">Predicted class</p>
            <p className="text-sm font-semibold text-success">Early Stage · 82.4%</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.75 }}
            className="glass absolute -top-4 right-0 hidden rounded-2xl px-5 py-4 sm:block"
          >
            <p className="text-xs text-muted-foreground">Model</p>
            <p className="text-sm font-semibold">Gradient Boosting + SMOTE</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
