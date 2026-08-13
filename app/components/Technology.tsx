"use client";

import Reveal from "./Reveal";
import TechnologyCard from "./TechnologyCard";

const technologies = [
  {
    number: "01",
    title: "Genetic Engineering",
    description:
      "Precision modification of genetic sequences using proprietary CRISPR-adjacent platforms, enabling targeted interventions at the molecular level.",
  },
  {
    number: "02",
    title: "Computational Biology",
    description:
      "Machine learning models trained on multi-omic datasets to predict protein folding, gene expression patterns, and cellular behavior with unprecedented accuracy.",
  },
  {
    number: "03",
    title: "Precision Therapeutics",
    description:
      "Translating computational insights into targeted therapeutic candidates — designed molecule by molecule for specific biological pathways.",
  },
];

export default function Technology() {
  return (
    <section
      id="technology"
      className="section-y section-padding relative"
      aria-labelledby="technology-heading"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 md:mb-20">
          <Reveal>
            <p className="eyebrow mb-6">Technology</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="technology-heading" className="display-heading max-w-2xl">
              Research platforms built for discovery at scale.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, i) => (
            <TechnologyCard key={tech.number} {...tech} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
