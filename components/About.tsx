"use client";

import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
            02 — About
          </p>
          <h2 className="mb-10 text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
            A short story
          </h2>
        </Reveal>

        <div className="space-y-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
          <Reveal delay={0.05}>
            <p>
              I grew up in <span className="text-zinc-200">Shanghai</span>,
              moved to Chapel Hill, NC, and have been building software
              seriously since middle school. I work at the intersection of{" "}
              <span className="text-zinc-200">ML evaluation</span>,{" "}
              <span className="text-zinc-200">quantitative finance</span>, and{" "}
              <span className="text-zinc-200">AI-native research tooling</span>{" "}
              — the through-line is making AI systems verifiable enough to
              trust with high-stakes decisions.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p>
              Outside core building: I organized a 60-person AI literacy
              workshop in Durham (supported by{" "}
              <span className="text-zinc-200">Meta</span> and{" "}
              <span className="text-zinc-200">Perplexity</span>), serve on the
              youth boards of UNC&apos;s Morehead Planetarium and the Museum of
              Life and Science, and was recently accepted to{" "}
              <span className="text-zinc-200">UNC PRIMES</span>. I&apos;m a
              junior at Chapel Hill High School, dual-enrolled at Durham Tech.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
