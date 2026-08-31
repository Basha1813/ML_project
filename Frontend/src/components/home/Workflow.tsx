import { motion } from "motion/react";
import { FiChevronRight } from "react-icons/fi";
import type { IconType } from "react-icons";

export type WorkflowStep = { label: string; icon?: IconType; note?: string };

export function Workflow({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
      {steps.map((step, i) => (
        <div key={step.label} className="flex flex-1 flex-col items-center gap-3 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.09 }}
            whileHover={{ y: -5 }}
            className="glass flex w-full flex-1 flex-col items-center gap-2 rounded-2xl px-4 py-5 text-center"
          >
            <span className="gradient-brand flex size-9 items-center justify-center rounded-xl text-xs font-bold text-primary-foreground">
              {step.icon ? <step.icon className="size-4" /> : i + 1}
            </span>
            <span className="text-sm font-semibold leading-snug">{step.label}</span>
            {step.note && <span className="text-xs text-muted-foreground">{step.note}</span>}
          </motion.div>
          {i < steps.length - 1 && (
            <FiChevronRight className="size-5 shrink-0 rotate-90 text-primary/60 lg:rotate-0" />
          )}
        </div>
      ))}
    </div>
  );
}
