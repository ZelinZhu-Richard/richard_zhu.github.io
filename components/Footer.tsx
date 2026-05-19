export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/[0.06] px-6 py-10 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <p>
          © {year} Zelin Zhu — AI systems, research tools, quantitative
          products.
        </p>
        <p className="font-mono">
          Built with{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 transition-colors hover:text-zinc-200"
          >
            Next.js
          </a>
          {" · "}
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 transition-colors hover:text-zinc-200"
          >
            Vercel
          </a>
        </p>
      </div>
    </footer>
  );
}
