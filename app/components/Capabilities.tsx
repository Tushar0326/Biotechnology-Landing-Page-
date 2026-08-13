"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { useReducedMotion } from "./hooks/useReducedMotion";

const capabilities = [
  {
    title: "Discovery",
    subtitle: "01",
    description:
      "Systematic exploration of biological design space — from genomic screening to novel pathway identification across diverse organism models.",
    detail: "847 pathways mapped",
  },
  {
    title: "Analysis",
    subtitle: "02",
    description:
      "Multi-omic data integration powered by neural architectures that reveal patterns invisible to traditional statistical methods.",
    detail: "4.2M data points daily",
  },
  {
    title: "Translation",
    subtitle: "03",
    description:
      "Bridging computational predictions to laboratory validation — accelerating the path from insight to engineered biological solution.",
    detail: "18 active programs",
  },
];

export default function Capabilities() {
  const reduced = useReducedMotion();

  return (
    <section
      className="section-y section-padding relative border-t border-border"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-360">
        <div className="mb-16 md:mb-24">
          <Reveal>
            <p className="eyebrow mb-6">Capabilities</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="capabilities-heading" className="display-heading max-w-xl">
              From discovery to deployment.
            </h2>
          </Reveal>
        </div>

        <div className="space-y-0 divide-y divide-border">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={i * 0.1}>
              <motion.div
                className="group grid gap-6 py-12 md:grid-cols-12 md:gap-8 md:py-16"
                whileHover={reduced ? {} : {}}
              >
                <div className="md:col-span-2">
                  <span className="font-display text-sm tracking-widest text-muted">
                    {cap.subtitle}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-3xl">
                    {cap.title}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="text-sm leading-relaxed text-muted md:text-base">
                    {cap.description}
                  </p>
                </div>
                <div className="flex items-start md:col-span-2 md:justify-end">
                  <span className="font-display text-xs tracking-wider text-accent-secondary/80">
                    {cap.detail}
                  </span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
