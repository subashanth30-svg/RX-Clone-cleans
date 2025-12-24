
// FAQ.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What makes your approach ‘extreme modern’?",
    a: "Clarity, performance, accessibility. We design systems that reduce to essentials, then scale with discipline—no ornament, no distractions, just utility.",
  },
  {
    q: "Do you work globally and remotely?",
    a: "Yes. Remote-first collaboration across markets with async workflows, crisp documentation, and weekly demos to maintain momentum.",
  },
  {
    q: "How do you ensure accessibility?",
    a: "Semantic markup, keyboard support, contrast budgets, automated checks, and manual audits baked into CI/CD. Accessibility is non‑negotiable.",
  },
  {
    q: "What’s your typical engagement model?",
    a: "Discovery → System design → MVP → Iteration. Ship small, learn fast, refine repeatedly until the solution feels inevitable.",
  },
  {
    q: "What’s your delivery timeline?",
    a: "Scope-dependent. Small systems: 2–4 weeks. Mid-size products: 8–12 weeks. Larger programs vary. Milestones and weekly demos ensure velocity.",
  },
];

const Faq = ({ title = "Frequently Asked Questions", caption = "Clear answers. No fluff." }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const itemRefs = useRef([]);

  const toggle = (idx) => setOpenIndex((prev) => (prev === idx ? null : idx));

  const onKeyDown = (e, idx) => {
    const last = faqs.length - 1;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(idx);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = idx === last ? 0 : idx + 1;
      itemRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = idx === 0 ? last : idx - 1;
      itemRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      itemRefs.current[last]?.focus();
    }
  };

  return (
    <section className="bg-white text-black w-full" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <header className="mb-10">
          <span className="uppercase tracking-widest text-xs font-semibold opacity-70">
            FAQ
          </span>
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-semibold mt-2">
            {title}
          </h2>
          <p className="text-sm md:text-base mt-2 opacity-80">{caption}</p>
          <div className="w-16 h-[2px] bg-black/80 mt-6" />
        </header>

        {/* List */}
        <ul className="divide-y divide-black/10" role="list">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const contentId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <li key={idx} className="py-2">
                <button
                  id={buttonId}
                  ref={(el) => (itemRefs.current[idx] = el)}
                  className="w-full text-left flex items-start justify-between gap-6 py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => toggle(idx)}
                  onKeyDown={(e) => onKeyDown(e, idx)}
                >
                  <span className="text-base md:text-lg font-semibold leading-snug">
                    {item.q}
                  </span>

                  {/* Plus/Minus icon (morph) */}
                  <span aria-hidden="true" className="mt-1">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      className="text-black"
                    >
                      {/* Horizontal line */}
                      <rect
                        x="5"
                        y="11"
                        width="14"
                        height="2"
                        fill="currentColor"
                        className="transition-opacity duration-200"
                        opacity="1"
                      />
                      {/* Vertical line (hidden when open) */}
                      <rect
                        x="11"
                        y="5"
                        width="2"
                        height="14"
                        fill="currentColor"
                        className={`transition-opacity duration-200 ${isOpen ? "opacity-0" : "opacity-100"}`}
                      />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={contentId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pr-8 text-sm md:text-base leading-relaxed opacity-90">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
``
