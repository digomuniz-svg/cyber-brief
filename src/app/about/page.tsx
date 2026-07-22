import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Cyber Brief",
  description: "Learn how Cyber Brief automatically curates cybersecurity news.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-4xl font-bold text-[#00ff41] cyber-glitch">
        About
      </h1>
      <div className="matrix-divider mb-8 w-32" />

      <div className="space-y-6 text-base leading-relaxed text-zinc-400">
        <section className="rounded-xl border border-[#00ff41]/10 bg-[#0d0d1a] p-6">
          <p className="terminal-prompt mb-2 text-sm font-semibold text-[#00d4ff]">What is Cyber Brief?</p>
          <p>
            <strong className="text-[#00ff41]">Cyber Brief</strong> is an AI-powered
            cybersecurity news aggregator. We collect articles from the most
            trusted sources in the infosec industry and summarize them using
            Groq AI (Llama 3.3 70B), delivering concise, actionable briefings.
          </p>
        </section>

        <section className="rounded-xl border border-[#00ff41]/10 bg-[#0d0d1a] p-6">
          <p className="terminal-prompt mb-2 text-sm font-semibold text-[#00d4ff]">How It Works</p>
          <ol className="list-decimal space-y-3 pl-5">
            <li>Every 4 hours, we scan 10+ top cybersecurity RSS feeds.</li>
            <li>
              Groq AI reads each article and produces a 2-3 paragraph summary
              with key technical details.
            </li>
            <li>Articles are categorized and tagged automatically.</li>
            <li>You get a clean, ad-supported briefing — free, forever.</li>
          </ol>
        </section>

        <section className="rounded-xl border border-[#00ff41]/10 bg-[#0d0d1a] p-6">
          <p className="terminal-prompt mb-2 text-sm font-semibold text-[#00d4ff]">Sources</p>
          <p>
            We aggregate from: The Hacker News, BleepingComputer, Krebs on Security,
            SecurityWeek, PortSwigger Research, Dark Reading, CSO Online, SANS ISC,
            Talos Intelligence, and Schneier on Security.
          </p>
        </section>

        <section className="rounded-xl border border-yellow-900/30 bg-[#1a1a0a] p-6">
          <p className="terminal-prompt mb-2 text-sm font-semibold text-yellow-400">Disclaimer</p>
          <p className="text-yellow-300/70">
            All summaries are AI-generated. For complete and accurate information,
            always refer to the original source article linked at the bottom of
            each briefing.
          </p>
        </section>
      </div>
    </div>
  );
}
