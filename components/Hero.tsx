"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "./Icons";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : { opacity: 0, y: 14 };
  const animate = { opacity: 1, y: 0 };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[88vh] items-center px-6 sm:px-8"
    >
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-5xl pt-32 pb-24">
        <motion.p
          initial={initial}
          animate={animate}
          transition={{ duration: 0.7, ease }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-zinc-400"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          available for research & founder collaborations
        </motion.p>

        <motion.h1
          initial={initial}
          animate={animate}
          transition={{ duration: 0.8, ease, delay: 0.05 }}
          className="text-4xl font-medium tracking-tight text-zinc-50 sm:text-5xl md:text-6xl"
        >
          Zelin Zhu{" "}
          <span className="text-zinc-500">(Richard)</span>
        </motion.h1>

        <motion.p
          initial={initial}
          animate={animate}
          transition={{ duration: 0.8, ease, delay: 0.12 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl"
        >
          Building AI-native financial infrastructure at{" "}
          <span className="text-zinc-200">Nexus Tensor Alpha</span>. Contributor
          at <span className="text-zinc-200">MeridianAlgo</span>. Working on
          real-time risk quantification for{" "}
          <span className="text-zinc-200">NeurIPS 2026</span>.
        </motion.p>

        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="https://al9ha.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
          >
            Nexus Tensor Alpha
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="https://github.com/ZelinZhu-Richard"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.4 }}
          className="mt-16 flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500 sm:text-sm"
        >
          <span>AI / ML systems</span>
          <span className="text-zinc-700">·</span>
          <span>Quantitative finance</span>
          <span className="text-zinc-700">·</span>
          <span>Research automation</span>
          <span className="text-zinc-700">·</span>
          <span>Evaluation & benchmarks</span>
        </motion.div>
      </div>
    </section>
  );
}
