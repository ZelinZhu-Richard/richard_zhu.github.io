"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";

type Project = {
  name: string;
  description: string;
  role: string;
  status: string;
  tags: string[];
  links: { label: string; href: string }[];
};

const projects: Project[] = [
  {
    name: "Nexus Tensor Alpha",
    description:
      "AI-native quantitative research firm. Multi-agent system for hypothesis generation, backtesting, and risk-aware portfolio construction.",
    role: "Founder",
    status: "In development · Targeting YC W27",
    tags: ["AI agents", "Quant", "Portfolio construction"],
    links: [
      { label: "Site", href: "https://al9ha.vercel.app/" },
      {
        label: "GitHub",
        href: "https://github.com/ZelinZhu-Richard/Nexus-Tensor-Alpha",
      },
    ],
  },
  {
    name: "MeridianAlgo / Apex Analysis",
    description:
      "Open-source nonprofit for financial research; deployed trading and analysis platform.",
    role: "Contributor",
    status: "Production · Founded by Liam Manoor",
    tags: ["Open source", "Trading", "Analysis"],
    links: [
      { label: "Apex Analysis", href: "https://apexanalysis.streamlit.app/" },
      {
        label: "GitHub",
        href: "https://github.com/ZelinZhu-Richard/Apex-Analysis",
      },
    ],
  },
  {
    name: "EqualVoice",
    description:
      "Accent bias benchmark for speech-to-text models. Measured WER disparity across accent groups.",
    role: "Builder · Duke SCAI Hackathon",
    status: "Finalist · All-high-school team",
    tags: ["AI evaluation", "ASR", "Bias benchmarking"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ZelinZhu-Richard/SCAI-duke-2026",
      },
      { label: "Devpost", href: "https://devpost.com/software/equalvoice-jf1y79" },
    ],
  },
  {
    name: "AutoResearchClaw",
    description:
      "Adaptive conformal prediction for distribution-shifted real-time options risk. Working toward NeurIPS 2026 submission.",
    role: "Researcher · UNC AIMING Lab (Prof. Huaxiu Yao)",
    status: "In progress",
    tags: ["Conformal prediction", "Options risk", "Research"],
    links: [],
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
                01 — Work
              </p>
              <h2 className="text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
                Selected projects
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={reduce ? undefined : { y: -2 }}
      className="group relative flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-500 hover:border-white/[0.14] hover:bg-white/[0.04] sm:p-7"
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.04] via-transparent to-transparent" />
      </div>

      <div className="relative flex flex-1 flex-col">
        <header className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium text-zinc-50">{project.name}</h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
        </header>

        <p className="mb-5 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <dl className="mb-5 space-y-1.5 text-xs">
          <div className="flex gap-3">
            <dt className="w-12 shrink-0 text-zinc-600">Role</dt>
            <dd className="text-zinc-300">{project.role}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-12 shrink-0 text-zinc-600">Status</dt>
            <dd className="text-zinc-300">{project.status}</dd>
          </div>
        </dl>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2">
          {project.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-zinc-100"
            >
              {l.label}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
