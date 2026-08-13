"use client";

import { useRef, useState, useEffect } from "react";
import Reveal from "./Reveal";
import Counter from "./Counter";

const stats = [
  {
    value: 98.7,
    suffix: "%",
    label: "Prediction Accuracy",
    decimals: 1,
  },
  {
    value: 42,
    suffix: "+",
    label: "Research Programs",
    decimals: 0,
  },
  {
    value: 12,
    suffix: "M+",
    label: "Biological Samples",
    decimals: 0,
    prefix: "",
  },
  {
    value: 18,
    suffix: "",
    label: "Active Discoveries",
    decimals: 0,
  },
];

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-y section-padding relative overflow-hidden"
      aria-labelledby="impact-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(183,255,74,0.04),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-360">
        <Reveal>
          <p className="eyebrow mb-6 text-center">Impact</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            id="impact-heading"
            className="display-heading mx-auto mb-16 max-w-2xl text-center md:mb-24"
          >
            Measurable progress in biological engineering.
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl lg:text-6xl">
                  <Counter
                    end={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    decimals={stat.decimals}
                    isVisible={isVisible}
                  />
                </p>
                <p className="mt-3 text-sm text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-muted/60">
          * Fictional metrics for design demonstration purposes.
        </p>
      </div>
    </section>
  );
}
