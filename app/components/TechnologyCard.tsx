"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useReducedMotion } from "./hooks/useReducedMotion";

interface TechnologyCardProps {
  number: string;
  title: string;
  description: string;
  index: number;
}

export default function TechnologyCard({
  number,
  title,
  description,
  index,
}: TechnologyCardProps) {
  const reduced = useReducedMotion();

  const hoverTransform = reduced ? "" : "hover:-translate-y-3 hover:shadow-[0_18px_60px_rgba(2,6,4,0.6)]";
  const titleHover = reduced ? "" : "group-hover:translate-x-1 group-active:translate-x-1";
  const arrowHover = reduced
    ? ""
    : "transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-active:-translate-y-0.5 group-active:translate-x-0.5";

  return (
    <motion.article
      className={`group relative overflow-hidden rounded-2xl card-elevated p-6 md:p-10 transition-transform duration-500 ${hoverTransform}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      whileHover={reduced ? {} : { y: -4 }}
    >
      {/* Background visual */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,var(--color-accent)/0%,transparent_60%)] transition-all duration-700 group-hover:opacity-90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-linear-to-r from-accent/40 to-transparent transition-all duration-700 group-hover:w-full group-active:w-full"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <span className="font-display text-sm tracking-widest text-muted">
          {number}
        </span>

        <h3 className={`mt-4 font-display text-xl font-medium tracking-tight text-foreground transition-transform duration-500 ${titleHover} md:text-2xl`}>
          {title}
        </h3>

        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
          {description}
        </p>

        <div className="mt-8 flex items-center gap-2 text-sm text-muted transition-colors duration-300 group-hover:text-accent group-active:text-accent">
          <span>Learn more</span>
          <ArrowUpRight size={16} className={arrowHover} aria-hidden="true" />
        </div>
      </div>
    </motion.article>
  );
}
