"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { useReducedMotion } from "./hooks/useReducedMotion";

const steps = ["Biology", "Data", "Intelligence", "Discovery"];

export default function Innovation() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="section-y section-padding relative overflow-hidden"
      aria-labelledby="innovation-heading"
    >
      <div className="mx-auto max-w-360">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-6">Innovation</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="innovation-heading"
                className="display-heading text-balance"
              >
                Biology is the world&apos;s most sophisticated technology.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                At Nexora, we believe the next era of innovation will be written in
                genetic code. Our philosophy bridges the gap between living systems
                and computational intelligence — translating the complexity of biology
                into actionable discovery.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                We don&apos;t just observe biological systems. We engineer them,
                measure them, and learn from them — building a continuous loop from
                hypothesis to breakthrough.
              </p>
            </Reveal>
          </div>

          <div className="flex items-center lg:col-span-4 lg:col-start-9">
            <div className="w-full">
              {steps.map((step, i) => (
                <div key={step}>
                  <Reveal delay={0.15 * i} direction="left">
                    <motion.div
                      className="group flex items-center gap-6 py-5"
                      whileHover={reduced ? {} : { x: 8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="font-display text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-3xl">
                        {step.toUpperCase()}
                      </span>
                      <div className="h-px flex-1 bg-border transition-colors duration-300 group-hover:bg-accent/30" />
                    </motion.div>
                  </Reveal>
                  {i < steps.length - 1 && (
                    <Reveal delay={0.15 * i + 0.05}>
                      <div className="flex justify-start pl-2" aria-hidden="true">
                        <span className="text-muted/40">↓</span>
                      </div>
                    </Reveal>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/3 blur-3xl"
        aria-hidden="true"
      />
    </section>
  );
}
