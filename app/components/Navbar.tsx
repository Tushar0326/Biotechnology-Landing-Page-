"use client";

import { useEffect, useState, useCallback } from "react";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import MobileMenu from "./MobileMenu";
import Link from "next/link";

const navLinks = [
  { label: "Research", href: "#research" },
  { label: "Technology", href: "#technology" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <motion.header
        initial={reduced ? { y: 0, opacity: 1 } : { y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 py-4 ${
          scrolled ? "glass-surface shadow-[0_8px_28px_rgba(0,0,0,0.28)]" : "bg-transparent"
        }`}
      >
        <nav
          className="section-padding mx-auto flex max-w-360 items-center justify-between"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="font-display text-sm font-medium tracking-[0.18em] text-foreground transition-opacity hover:opacity-80"
            aria-label="Nexora Bio home"
          >
            NEXORA BIO
          </Link>

          <ul className="hidden items-center gap-10 md:flex" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted transition-colors duration-300 hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full border border-border bg-surface/50 px-5 py-2.5 text-sm text-foreground transition-all duration-300 hover:border-accent/40 hover:bg-surface md:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
                <div className="relative h-3 w-5">
                  <span
                    className={`absolute left-0 block h-px w-5 bg-foreground transition-transform duration-300 ${
                      menuOpen ? "top-1.5 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-1.5 block h-px w-5 bg-foreground transition-opacity duration-200 ${
                      menuOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-px w-5 bg-foreground transition-transform duration-300 ${
                      menuOpen ? "top-1.5 -rotate-45" : "top-3"
                    }`}
                  />
                </div>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu links={navLinks} onClose={closeMenu} />
        )}
      </AnimatePresence>
    </>
  );
}
