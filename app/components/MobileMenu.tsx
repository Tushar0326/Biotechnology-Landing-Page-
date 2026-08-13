"use client";

import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { ArrowUpRight } from "lucide-react";

interface MobileMenuProps {
  links: { label: string; href: string }[];
  onClose: () => void;
}

const containerVariantsBase: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
  exit: { opacity: 0, transition: { duration: 0.22 } },
};

const itemVariantsBase: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function MobileMenu({ links, onClose }: MobileMenuProps) {
  const reduced = useReducedMotion();

  const containerVariants = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 }, exit: { opacity: 1 } }
    : containerVariantsBase;

  const itemVariants = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : itemVariantsBase;

  return (
    <motion.div
      id="mobile-menu"
      className="fixed inset-0 z-40 flex flex-col bg-background/95 backdrop-blur-xl md:hidden"
      initial={reduced ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.36 }}
    >
      <motion.nav
        className="flex flex-1 flex-col justify-center section-padding"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        aria-label="Mobile navigation"
      >
        <ul className="space-y-6" role="list">
          {links.map((link) => (
            <motion.li key={link.href} variants={itemVariants}>
              <a
                href={link.href}
                onClick={onClose}
                className="font-display text-4xl font-medium tracking-tight text-foreground transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.div variants={itemVariants} className="mt-12">
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm text-foreground"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </motion.div>
      </motion.nav>
    </motion.div>
  );
}
