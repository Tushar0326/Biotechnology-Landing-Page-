"use client";

import { motion, AnimatePresence } from "framer-motion";

export interface ResearchNodeData {
  id: string;
  label: string;
  title: string;
  metrics: { label: string; value: string }[];
}

interface ResearchNodeProps {
  node: ResearchNodeData;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  position: { top?: string; bottom?: string; left?: string; right?: string };
}

export default function ResearchNode({
  node,
  isActive,
  onActivate,
  onDeactivate,
  position,
}: ResearchNodeProps) {
  return (
    <div
      className="absolute"
      style={position}
    >
      <button
        type="button"
        className={`group relative flex items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-all duration-400 ${
          isActive
            ? "border-accent/50 bg-surface/90 shadow-[0_0_30px_rgba(183,255,74,0.12)]"
            : "border-border bg-surface/60 hover:border-accent/30 hover:bg-surface/80"
        }`}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onFocus={onActivate}
        onBlur={onDeactivate}
        aria-expanded={isActive}
        aria-label={`${node.label}: ${node.title}`}
      >
        <span
          className={`h-2 w-2 rounded-full transition-colors duration-300 ${
            isActive ? "bg-accent shadow-[0_0_8px_rgba(183,255,74,0.6)]" : "bg-accent-secondary/60"
          }`}
          aria-hidden="true"
        />
        <span className="font-display text-xs tracking-widest text-foreground">
          {node.label}
        </span>
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="absolute left-0 top-full z-20 mt-3 w-64 rounded-xl border border-border bg-surface/95 p-5 backdrop-blur-md md:w-72"
            role="tooltip"
          >
            <p className="font-display text-sm font-medium tracking-wide text-accent">
              {node.title}
            </p>
            <dl className="mt-4 space-y-3">
              {node.metrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs text-muted">{metric.label}</dt>
                  <dd className="font-display text-sm text-foreground">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
