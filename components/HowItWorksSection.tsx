"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Registruj se",
    desc: "Vyplníš krátký formulář. Žádné složitosti, žádné technické znalosti. Hotovo za 2 minuty.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    color: "indigo",
  },
  {
    number: "02",
    title: "Nastavíme ti systém",
    desc: "Náš tým ti připraví celý systém na míru. Nasadíme e-shop, zakázky i marketing — ty jen schválíš.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "violet",
  },
  {
    number: "03",
    title: "Začneš šetřit čas",
    desc: "Od prvního dne automatizujeme tvou rutinu. Objednávky, marketing, komunikace — vše běží samo.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    color: "cyan",
  },
];

const colorMap: Record<string, { ring: string; bg: string; text: string; line: string }> = {
  indigo: { ring: "border-indigo-500/30", bg: "bg-indigo-500/10", text: "text-indigo-400", line: "from-indigo-500/40" },
  violet: { ring: "border-violet-500/30", bg: "bg-violet-500/10", text: "text-violet-400", line: "from-violet-500/40" },
  cyan:   { ring: "border-cyan-500/30",   bg: "bg-cyan-500/10",   text: "text-cyan-400",   line: "from-cyan-500/40"   },
};

export function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section
      id="how"
      ref={ref}
      className="snap-start min-h-screen relative bg-black py-24 text-white overflow-hidden flex items-center"
    >
      {/* Background */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-150 w-150 -translate-x-1/2 rounded-full bg-violet-900/10 blur-[160px]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
            Jak to funguje?
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Tři kroky k{" "}
            <span className="bg-linear-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              lepšímu podnikání
            </span>
          </h2>
          <p className="mt-4 mx-auto max-w-lg text-zinc-400">
            Žádné složité nastavování. Od registrace po první výsledky za méně než 24 hodin.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative flex flex-col gap-0 lg:flex-row lg:gap-8">
          {/* Connecting line (desktop) */}
          <div className="pointer-events-none absolute top-12 left-0 right-0 hidden lg:block">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeInOut" }}
              className="mx-auto h-px bg-linear-to-r from-indigo-500/40 via-violet-500/40 to-cyan-500/40 origin-left"
              style={{ width: "calc(100% - 96px)", marginLeft: "48px" }}
            />
          </div>

          {steps.map((step, i) => {
            const c = colorMap[step.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.18 }}
                className="relative flex flex-1 flex-col items-center text-center px-4"
              >
                {/* Connector line (mobile) */}
                {i < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={inView ? { scaleY: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.18 }}
                    className={`lg:hidden absolute top-24 left-1/2 w-px h-16 bg-linear-to-b ${c.line} to-transparent origin-top`}
                  />
                )}

                {/* Step number badge */}
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`relative mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border-2 ${c.ring} ${c.bg}`}
                >
                  {/* Glow */}
                  <div className={`pointer-events-none absolute inset-0 rounded-3xl ${c.bg} blur-xl opacity-60`} />
                  <div className={`relative z-10 ${c.text}`}>{step.icon}</div>
                  {/* Number chip */}
                  <span className={`absolute -top-3 -right-3 flex h-7 w-7 items-center justify-center rounded-full border ${c.ring} bg-black text-xs font-bold ${c.text}`}>
                    {step.number}
                  </span>
                </motion.div>

                <h3 className="mb-3 text-xl font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400 max-w-xs">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA hint */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-20 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/3 px-6 py-3 text-sm text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Průměrný zákazník šetří <span className="font-semibold text-white mx-1">15+ hodin</span> týdně
          </div>
        </motion.div>
      </div>
    </section>
  );
}
