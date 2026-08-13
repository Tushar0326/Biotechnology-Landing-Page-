"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { useReducedMotion } from "./hooks/useReducedMotion";

export default function FinalCTA() {
  const reduced = useReducedMotion();

  return (
    <section
      id="contact"
      className="section-y section-padding relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(183,255,74,0.08),transparent_60%)]" />
        {!reduced && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-accent/30"
                style={{
                  left: `${15 + i * 14}%`,
                  top: `${20 + (i % 3) * 25}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              />
            ))}
          </>
        )}
      </div>

      <div className="relative mx-auto max-w-360">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow mb-8">Partner With Us</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              id="cta-heading"
              className="font-display text-[clamp(2.25rem,5vw+0.5rem,5rem)] font-medium leading-[1.05] tracking-tight text-balance"
            >
              Let&apos;s build what biology couldn&apos;t build alone.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-lg text-base text-muted md:text-lg">
              Whether you&apos;re exploring a research partnership or seeking to
              translate biological insights into real-world applications — we&apos;re
              ready to collaborate.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex justify-center md:mt-12">
              <a
                href="mailto:hello@nexorabio.com"
                className="group btn-primary px-8 py-4"
              >
                Start a Conversation
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="accent-line mx-auto mt-24 max-w-xs md:mt-32" aria-hidden="true" />
    </section>
  );
}
