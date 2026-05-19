"use client";

import { ArrowUpRight, GitHub, LinkedIn, Mail } from "./Icons";
import { Reveal } from "./Reveal";

const channels = [
  {
    label: "Email",
    value: "richardrizzling@gmail.com",
    href: "mailto:richardrizzling@gmail.com",
    Icon: Mail,
  },
  {
    label: "GitHub",
    value: "ZelinZhu-Richard",
    href: "https://github.com/ZelinZhu-Richard",
    Icon: GitHub,
  },
  {
    label: "LinkedIn",
    value: "Zelin Zhu",
    href: "https://www.linkedin.com/in/zelin-zhu-a4102b322",
    Icon: LinkedIn,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
            03 — Contact
          </p>
          <h2 className="mb-6 text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
            Let&apos;s build something.
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mb-10 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Open to research collaborations, AI/quant projects, hackathons, and
            conversations with builders working on similar problems.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.04] sm:grid-cols-2">
            {channels.map(({ label, value, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 bg-[#0a0a0a] px-5 py-5 transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center gap-4">
                  <Icon className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-zinc-200" />
                  <div>
                    <div className="text-xs text-zinc-500">{label}</div>
                    <div className="text-sm text-zinc-200">{value}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
