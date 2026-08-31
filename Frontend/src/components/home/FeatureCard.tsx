import { motion } from "motion/react";
import type { IconType } from "react-icons";

export function FeatureCard({
  icon: Icon,
  title,
  description,
  index = 0,
}: {
  icon: IconType;
  title: string;
  description: string;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass group rounded-3xl p-7 transition-shadow hover:shadow-[var(--shadow-lift)]"
    >
      <span className="gradient-brand flex size-12 items-center justify-center rounded-2xl text-primary-foreground shadow-[var(--shadow-glow)]">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </motion.article>
  );
}
