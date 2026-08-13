"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import ResearchNode, { type ResearchNodeData } from "./ResearchNode";

const nodes: ResearchNodeData[] = [
  {
    id: "cell",
    label: "CELL SYSTEM",
    title: "Cellular Analysis",
    metrics: [
      { label: "Active cultures", value: "3,847" },
      { label: "Viability rate", value: "96.2%" },
      { label: "Growth cycles", value: "142" },
    ],
  },
  {
    id: "dna",
    label: "DNA NODE",
    title: "Sequence Mapping",
    metrics: [
      { label: "Mapped sequences", value: "28,491" },
      { label: "Coverage depth", value: "124x" },
      { label: "Variant calls", value: "1,203" },
    ],
  },
  {
    id: "protein",
    label: "PROTEIN NODE",
    title: "Protein Synthesis",
    metrics: [
      { label: "Interaction probability", value: "87.4%" },
      { label: "Analyzed samples", value: "12,842" },
      { label: "Fold confidence", value: "94.1%" },
    ],
  },
  {
    id: "data",
    label: "DATA INSIGHT",
    title: "Predictive Analytics",
    metrics: [
      { label: "Model accuracy", value: "98.7%" },
      { label: "Data points processed", value: "4.2M" },
      { label: "Discovery rate", value: "+34%" },
    ],
  },
];

const positions: React.CSSProperties[] = [
  { top: "8%", left: "50%", transform: "translateX(-50%)" },
  { top: "32%", left: "12%" },
  { top: "32%", right: "12%" },
  { bottom: "12%", left: "50%", transform: "translateX(-50%)" },
];

export default function ResearchVisualization() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleActivate = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="research"
      className="section-y section-padding relative overflow-hidden"
      aria-labelledby="research-heading"
    >
      <div className="mx-auto max-w-360">
        <div className="mb-12 md:mb-16">
          <Reveal>
            <p className="eyebrow mb-6">Research Interface</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="research-heading" className="display-heading max-w-2xl">
              Interactive molecular intelligence.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-muted">
              Explore our research pipeline — interact with each node to reveal
              analytical data from our discovery systems.
            </p>
          </Reveal>
        </div>

        {/* Desktop interactive visualization */}
        <Reveal delay={0.2}>
          <div
            className="relative mx-auto hidden aspect-16/10 max-h-150 w-full max-w-4xl rounded-2xl border border-border bg-surface/30 md:block"
            role="img"
            aria-label="Interactive research visualization with four connected nodes"
          >
            <div
              className="absolute inset-0 rounded-2xl opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
              aria-hidden="true"
            />

            <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
              <line x1="50%" y1="15%" x2="20%" y2="38%" stroke="rgba(84,230,194,0.2)" strokeWidth="1" />
              <line x1="50%" y1="15%" x2="80%" y2="38%" stroke="rgba(84,230,194,0.2)" strokeWidth="1" />
              <line x1="20%" y1="38%" x2="50%" y2="82%" stroke="rgba(84,230,194,0.2)" strokeWidth="1" />
              <line x1="80%" y1="38%" x2="50%" y2="82%" stroke="rgba(84,230,194,0.2)" strokeWidth="1" />
              <line x1="20%" y1="38%" x2="80%" y2="38%" stroke="rgba(183,255,74,0.1)" strokeWidth="1" strokeDasharray="4 4" />
            </svg>

            <div
              className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/40"
              aria-hidden="true"
            >
              <div className="absolute inset-0 animate-ping rounded-full bg-accent/20" />
            </div>

            {nodes.map((node, i) => (
              <div key={node.id} style={positions[i]} className="absolute">
                <ResearchNode
                  node={node}
                  isActive={activeId === node.id}
                  onActivate={() => handleActivate(node.id)}
                  onDeactivate={() => setActiveId(null)}
                  position={{}}
                />
              </div>
            ))}
          </div>
        </Reveal>

        {/* Mobile stacked interface */}
        <div className="space-y-3 md:hidden">
          {nodes.map((node, i) => (
            <Reveal key={node.id} delay={i * 0.08}>
              <div className="rounded-xl border border-border bg-surface/40">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                  onClick={() => handleActivate(node.id)}
                  aria-expanded={activeId === node.id}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeId === node.id ? "bg-accent" : "bg-accent-secondary/60"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-display text-xs tracking-widest">
                      {node.label}
                    </span>
                  </div>
                  <span className="text-muted">{activeId === node.id ? "−" : "+"}</span>
                </button>
                {activeId === node.id && (
                  <div className="border-t border-border px-5 pb-5 pt-2">
                    <p className="font-display text-sm text-accent">
                      {node.title}
                    </p>
                    <dl className="mt-3 space-y-2">
                      {node.metrics.map((metric) => (
                        <div key={metric.label} className="flex justify-between gap-4">
                          <dt className="text-xs text-muted">{metric.label}</dt>
                          <dd className="font-display text-sm">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
