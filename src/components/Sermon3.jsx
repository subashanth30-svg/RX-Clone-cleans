
import React from "react";

const Sermon3 = () => {
  return (
    <div className="bg-white text-black min-h-screen max-h-[350vh] w-full">
      {/* Page container */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-[20vh] flex flex-col gap-16">
        {/* ───── Hero / Title ───── */}
        <header className="flex flex-col items-start gap-10">
          <span className="uppercase tracking-widest text-xs font-semibold">
            About us
          </span>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            We design meaningful experiences for a restless world.
          </h1>

          <p className="text-sm md:text-base leading-relaxed max-w-2xl">
            We’re an independent multidisciplinary team focused on clarity,
            usefulness, and cultural impact. We build products and systems that
            feel inevitable—precise, efficient, and human. No layers, no noise.
            Just intent turned into reality.
          </p>

          {/* subtle divider */}
          <div className="w-16 h-[2px] bg-black/80" />
        </header>

        {/* ───── Mission & Approach ───── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">
              Mission
            </h2>
            <p className="text-sm md:text-base leading-relaxed">
              Reduce complexity. Amplify value. Our work strips away the
              unnecessary to reveal a crisp core—then we build forward with
              discipline. Every decision is measured against utility, beauty, and
              longevity.
            </p>
          </div>

          <div className="md:col-span-1">
            <h3 className="text-xl font-semibold mb-3">Approach</h3>
            <ul className="text-sm md:text-base space-y-2">
              <li>• Systems over pages</li>
              <li>• Fewer features, stronger outcomes</li>
              <li>• Accessibility is non‑negotiable</li>
              <li>• Ship, learn, refine</li>
            </ul>
          </div>
        </section>

        {/* ───── Values Cards ───── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Clarity",
              desc:
                "We write, design, and build to be unmistakably clear—so intent is obvious and action feels effortless.",
            },
            {
              title: "Care",
              desc:
                "We respect users’ time and attention. Thoughtful defaults, sharp performance, and honest interfaces.",
            },
            {
              title: "Consistency",
              desc:
                "Strong systems beat strong pages. We design repeatable patterns that scale without friction.",
            },
          ].map((card) => (
            <article
              key={card.title}
              className="border border-black/10 rounded-lg p-5 hover:border-black transition-colors"
            >
              <h4 className="text-lg font-semibold mb-2">{card.title}</h4>
              <p className="text-sm leading-relaxed">{card.desc}</p>
            </article>
          ))}
        </section>

        {/* ───── Stats Row ───── */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { kpi: "12+", label: "Years shipping" },
            { kpi: "28", label: "Active clients" },
            { kpi: "5", label: "Markets" },
            { kpi: "∞", label: "Curiosity" },
          ].map((s) => (
            <div
              key={s.label}
              className="border border-black/10 rounded-lg p-5 flex flex-col"
            >
              <span className="text-3xl md:text-4xl font-semibold">{s.kpi}</span>
              <span className="text-xs md:text-sm mt-2 opacity-70">{s.label}</span>
            </div>
          ))}
        </section>

        {/* ───── Timeline / Milestones ───── */}
        <section>
          <h3 className="text-2xl md:text-3xl font-semibold mb-6">Milestones</h3>
          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-2 md:left-3 top-0 bottom-0 w-[2px] bg-black/10" />
            <ul className="space-y-6">
              {[
                {
                  year: "2013",
                  title: "Founded",
                  desc:
                    "Started with one principle: reduce to essential, then iterate relentlessly.",
                },
                {
                  year: "2017",
                  title: "System First",
                  desc:
                    "Shifted from page-level delivery to design systems and component libraries.",
                },
                {
                  year: "2020",
                  title: "Global Collaboration",
                  desc:
                    "Expanded across markets with remote-first workflows and inclusive processes.",
                },
                {
                  year: "2024",
                  title: "Operational Excellence",
                  desc:
                    "Automated QA, performance budgets, and a11y checks baked into CI/CD.",
                },
              ].map((item) => (
                <li key={item.year} className="pl-8 relative">
                  {/* dot */}
                  <span className="absolute left-0 top-[6px] size-3 rounded-full bg-black" />
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-widest opacity-70">
                      {item.year}
                    </span>
                    <span className="text-lg font-semibold">{item.title}</span>
                    <p className="text-sm leading-relaxed opacity-90">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───── CTA / Contact ───── */}
        <section className="border border-black/10 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-semibold">
              Ready to build something essential?
            </h3>
            <p className="text-sm md:text-base leading-relaxed mt-2 opacity-90">
              We partner with teams who value clarity and momentum. One small step,
              then repeat—until it looks inevitable.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-black rounded-md font-semibold hover:bg-black hover:text-white transition-colors">
              Start a project
            </button>
            <button className="px-4 py-2 border border-black/30 rounded-md font-semibold hover:border-black transition-colors">
              Contact
            </button>
          </div>
        </section>

        {/* ───── Footer meta ───── */}
        <footer className="pt-4 border-t border-black/10 text-xs opacity-70">
          <div className="flex flex-col md:flex-row justify-between gap-2">
            <span>© {new Date().getFullYear()}—Essential studio</span>
            <span>Accessibility · Performance · Privacy-first</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Sermon3;
