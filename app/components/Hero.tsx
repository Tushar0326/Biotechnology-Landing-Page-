"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useReducedMotion } from "./hooks/useReducedMotion";

const MolecularScene = dynamic(() => import("./MolecularScene"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full min-h-80 items-center justify-center lg:min-h-0"
      aria-hidden="true"
    >
      <div className="h-32 w-32 animate-pulse rounded-full bg-accent/4" />
    </div>
  ),
});

const textVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-dvh overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_75%_35%,rgba(183,255,74,0.05),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_85%,rgba(84,230,194,0.03),transparent_55%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-dvh items-center section-padding pt-28 pb-20 md:pt-32">
        <div className="mx-auto w-full max-w-360">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 xl:gap-16">
            {/* Copy column */}
            <div className="max-w-xl lg:max-w-none">
              <motion.div
                custom={0}
                variants={textVariants}
                initial={reduced ? "visible" : "hidden"}
                animate="visible"
                className="mb-8 flex items-center gap-4 md:mb-10"
              >
                <span className="eyebrow">
                  <span className="eyebrow-accent">Nexora Bio</span>
                  <span className="mx-3 text-border">/</span>
                  Engineering Biology
                </span>
              </motion.div>

              <motion.h1
                id="hero-heading"
                custom={1}
                variants={textVariants}
                initial={reduced ? "visible" : "hidden"}
                animate="visible"
                className="hero-heading text-balance"
              >
                Engineering
                <br />
                biology for
                <br />
                <span className="text-gradient-accent">what comes next.</span>
              </motion.h1>

              <motion.p
                custom={2}
                variants={textVariants}
                initial={reduced ? "visible" : "hidden"}
                animate="visible"
                className="prose-body mt-7 max-w-md md:mt-9"
              >
                Nexora combines computational biology, biological engineering, and
                scientific discovery to unlock systems nature has been refining for
                billions of years.
              </motion.p>

              <motion.div
                custom={3}
                variants={textVariants}
                initial={reduced ? "visible" : "hidden"}
                animate="visible"
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-11"
              >
                <a href="#research" className="btn-primary group">
                  Explore Research
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a href="#about" className="btn-secondary group">
                  Discover Nexora
                  <ArrowDown
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>

              <motion.div
                custom={4}
                variants={textVariants}
                initial={reduced ? "visible" : "hidden"}
                animate="visible"
                className="mt-14 hidden items-center gap-8 border-t border-border-subtle pt-8 md:flex"
              >
                <div>
                  <p className="font-display text-2xl font-medium tracking-tight">
                    42<span className="text-accent">+</span>
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-muted">
                    Research programs
                  </p>
                </div>
                <div className="h-8 w-px bg-border-subtle" aria-hidden="true" />
                <div>
                  <p className="font-display text-2xl font-medium tracking-tight">
                    12M<span className="text-accent-secondary">+</span>
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-muted">
                    Biological samples
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Visualization column */}
            <motion.div
              custom={2}
              variants={textVariants}
              initial={reduced ? "visible" : "hidden"}
              animate="visible"
              className="relative"
            >
              <div className="relative mx-auto aspect-square max-h-105 w-full max-w-130 lg:mx-0 lg:ml-auto lg:max-h-none lg:h-[min(72vh,640px)] lg:max-w-none">
                <div
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(183,255,74,0.04)_0%,transparent_70%)]"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 lg:inset-[-5%]">
                  <MolecularScene />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="eyebrow text-[0.6rem] opacity-60">Scroll to explore</span>
          <motion.div
            animate={reduced ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-9 w-5 items-start justify-center rounded-full border border-border-subtle pt-1.5"
          >
            <div className="h-1.5 w-px bg-accent/70" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
