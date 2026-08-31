import { motion } from "motion/react";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 77.38, decimals: 2, suffix: "%", label: "Model Accuracy" },
  { value: 20, decimals: 0, suffix: "+", label: "Clinical Features" },
  { value: 419, decimals: 0, suffix: "", label: "Patient Records" },
  { value: 2, decimals: 0, suffix: "", label: "Prediction Classes" },
];

function Stat({
  value,
  decimals,
  suffix,
  label,
  index,
}: (typeof stats)[number] & { index: number }) {
  const { ref, display } = useCountUp(value, decimals);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass rounded-3xl px-6 py-8 text-center"
    >
      <p className="gradient-text text-3xl font-bold sm:text-4xl">
        <span ref={ref}>{display}</span>
        {suffix}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="section-pad relative">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Stat key={s.label} {...s} index={i} />
        ))}
      </div>
    </section>
  );
}
