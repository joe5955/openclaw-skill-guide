import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface StepCardProps {
  number: number;
  title: string;
  description: string;
  children: ReactNode;
}

export default function StepCard({ number, title, description, children }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative pl-12 md:pl-16 pb-12 last:pb-0"
    >
      {/* Vertical connector line */}
      <div className="absolute left-[18px] md:left-[26px] top-10 bottom-0 w-px bg-gradient-to-b from-terminal-green/40 to-transparent" />

      {/* Step number badge */}
      <div className="absolute left-0 md:left-2 top-0 w-9 h-9 md:w-11 md:h-11 rounded-lg bg-terminal-surface-raised border border-terminal-green/30 flex items-center justify-center">
        <span className="font-mono font-bold text-terminal-green text-sm md:text-base glow-green">
          {number}
        </span>
      </div>

      {/* Content */}
      <div>
        <h3 className="font-mono font-bold text-lg md:text-xl text-foreground mb-1">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm md:text-base mb-4 leading-relaxed">
          {description}
        </p>
        {children}
      </div>
    </motion.div>
  );
}
