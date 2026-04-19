"use client";

import { motion } from "motion/react";
import { MovingBorderButton } from "@/components/ui/moving-border";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const gridBg = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
  backgroundSize: "60px 60px",
};

// ─── Pain Points ─────────────────────────────────────────────────────────────

const problems = [
  "Veškerou administrativu řešíš po večerech",
  "Objednávky, směny a zakázky máš roztroušené v papírech nebo Excelu",
  "Víš, že bys měl být víc vidět online, ale nevíš jak",
  "Agentury jsou moc drahé a složité systémy ještě horší",
];

export function PainPointsSection() {
  return (
    <section id="painpoints" className="snap-start min-h-screen relative bg-black py-24 text-white overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-900/15 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0" style={gridBg} />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-sm text-red-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
            Znáš to?
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Problémy, které{" "}
            <span className="bg-linear-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              tě brzdí
            </span>
          </h2>
          <p className="mt-4 mx-auto max-w-lg text-zinc-400">
            Většina malých podnikatelů se potýká s tím samým. Ty na to nemusíš být sám.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group flex items-start gap-4 rounded-2xl border border-red-500/10 bg-red-950/20 p-5 backdrop-blur-sm transition-colors hover:border-red-500/25 hover:bg-red-950/30"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-sm font-bold text-red-400">
                ✕
              </span>
              <p className="text-sm leading-relaxed text-zinc-300">{p}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Solution ────────────────────────────────────────────────────────────────

const solutions = [
  {
    title: "Správa zakázek",
    desc: "Směny a provoz přehledně na jednom místě. Žádné papíry, žádný Excel.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
    color: "indigo",
  },
  {
    title: "Vlastní e-shop",
    desc: "Online objednávky a vlastní prezentace bez nutnosti programátora.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
    color: "violet",
  },
  {
    title: "AI Marketing",
    desc: "Automatizovaný marketing pomocí AI. Sociální sítě a kampaně bez zbytečné námahy.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    color: "cyan",
  },
  {
    title: "Mobilní aplikace",
    desc: "Aplikace pro tebe i tvé zákazníky. Vše dostupné kdykoliv a odkudkoliv.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18h3" />
      </svg>
    ),
    color: "emerald",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  indigo:  { bg: "bg-indigo-500/10",  border: "border-indigo-500/20",  text: "text-indigo-400",  glow: "bg-indigo-600/20"  },
  violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/20",  text: "text-violet-400",  glow: "bg-violet-600/20"  },
  cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/20",    text: "text-cyan-400",    glow: "bg-cyan-600/20"    },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400", glow: "bg-emerald-600/20" },
};

export function SolutionSection() {
  return (
    <section id="solution" className="snap-start min-h-screen relative bg-black py-24 text-white overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-0 h-125 w-125 rounded-full bg-indigo-900/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-100 w-100 rounded-full bg-violet-900/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0" style={gridBg} />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
            Řešení, které dává smysl
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Vše, co potřebuješ{" "}
            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              k řízení podnikání
            </span>
          </h2>
          <p className="mt-4 mx-auto max-w-lg text-zinc-400">
            RIGICOM propojuje vše na jednom místě. Přehledně, jednoduše, dostupně.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {solutions.map((s, i) => {
            const c = colorMap[s.color];
            return (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`group relative overflow-hidden rounded-2xl border ${c.border} bg-white/3 p-6 backdrop-blur-sm transition-all hover:bg-white/6`}
              >
                <div className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full ${c.glow} blur-[60px] opacity-40 transition-opacity group-hover:opacity-80`} />
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${c.border} ${c.bg} ${c.text}`}>
                  {s.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Stats ───────────────────────────────────────────────────────────────────

export function StatsSection() {
  return (
    <section id="stats" className="snap-start min-h-screen relative bg-black py-24 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-indigo-950/20 via-transparent to-violet-950/20" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-800/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
            Šetři čas
          </span>

          <div className="mt-6 flex items-end gap-4">
            <span className="bg-linear-to-br from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text text-[8rem] font-black leading-none tracking-tighter text-transparent sm:text-[10rem]">
              15
            </span>
            <div className="mb-5 text-left">
              <p className="text-3xl font-bold text-white">hodin</p>
              <p className="text-3xl font-bold text-zinc-500">týdně</p>
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Automatizujeme rutinní práci, aby ses mohl soustředit na to, co tě skutečně živí.
            Objednávky se automaticky propisují do výroby, komunikace se zjednodušuje
            a marketing běží bez zbytečné námahy.
          </p>

          <div className="mt-12 grid w-full max-w-3xl gap-5 sm:grid-cols-3">
            {[
              { value: "100%", label: "Automatizované objednávky" },
              { value: "1 den",  label: "Rychlé nasazení"          },
              { value: "24/7",   label: "Dostupnost systému"       },
            ].map((stat, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="rounded-2xl border border-white/[0.07] bg-white/3 p-5"
              >
                <p className="text-3xl font-bold bg-linear-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Audience ────────────────────────────────────────────────────────────────

const audience = [
  { icon: "🔨", label: "Živnostníci a řemeslníci",  desc: "Truhláři, elektrikáři, instalatéři a další řemeslníci."       },
  { icon: "🏠", label: "Penziony a ubytování",       desc: "Apartmány, penziony a malá ubytovací zařízení."               },
  { icon: "👨‍👩‍👧", label: "Rodinné firmy",              desc: "Rodinné podnikání, které chce růst a modernizovat."          },
  { icon: "📈", label: "Růstoví podnikatelé",         desc: "Kdo chce růst, ale nemá čas ani budget na drahá řešení."      },
];

export function AudienceSection() {
  return (
    <section id="audience" className="snap-start min-h-screen relative bg-black py-24 text-white overflow-hidden">
      <div className="pointer-events-none absolute right-0 bottom-0 h-100 w-100 rounded-full bg-cyan-900/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0" style={gridBg} />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            Pro koho je RIGICOM?
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Jsme tu{" "}
            <span className="bg-linear-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              pro tebe
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audience.map((a, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group flex flex-col items-center rounded-2xl border border-white/[0.07] bg-white/3 p-6 text-center backdrop-blur-sm transition-colors hover:border-cyan-500/20 hover:bg-white/6"
            >
              <span className="mb-4 text-4xl">{a.icon}</span>
              <h3 className="mb-2 text-sm font-semibold text-white">{a.label}</h3>
              <p className="text-xs leading-relaxed text-zinc-500">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────────

const basicFeatures    = ["Správa zakázek a směn", "Základní online prezentace", "Emailová podpora", "Mobilní aplikace"];
const premiumFeatures  = ["Vše ze základního plánu", "Vlastní e-shop a online objednávky", "AI automatizovaný marketing", "Prioritní podpora 24/7", "Vlastní doména a branding"];

export function PricingSection() {
  return (
    <section id="pricing" className="snap-start min-h-screen relative bg-black py-24 text-white overflow-hidden">
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-100 w-100 -translate-y-1/2 rounded-full bg-violet-900/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-100 w-100 -translate-y-1/2 rounded-full bg-indigo-900/20 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0" style={gridBg} />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
            Dostupné pro každého
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Jednoduché{" "}
            <span className="bg-linear-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              ceny
            </span>
          </h2>
          <p className="mt-4 text-zinc-400">Bez závazků. Bez složitostí.</p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Basic */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col rounded-3xl border border-white/[0.07] bg-white/3 p-8"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Základní řešení</p>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-5xl font-black text-white">1 490</span>
              <span className="mb-1.5 text-sm text-zinc-400">Kč / měsíc</span>
            </div>
            <p className="mt-4 text-sm text-zinc-400">
              Pro podnikatele, kteří chtějí začít jednoduše a bez velkých investic.
            </p>
            <ul className="mt-6 flex flex-col gap-3 flex-1">
              {basicFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-zinc-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs text-indigo-400">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button
              className="mt-8 block w-full rounded-xl border border-white/10 bg-white/5 py-3 text-center text-sm font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              Začít zdarma
            </button>
          </motion.div>

          {/* Premium */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative flex flex-col overflow-hidden rounded-3xl border border-indigo-500/30 bg-linear-to-b from-indigo-950/50 to-violet-950/50 p-8"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-indigo-600/20 blur-[80px]" />
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Kompletní systém</p>
              <span className="rounded-full bg-indigo-500/20 px-3 py-0.5 text-xs font-medium text-indigo-300">
                Nejoblíbenější
              </span>
            </div>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-5xl font-black bg-linear-to-r from-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                2 990
              </span>
              <span className="mb-1.5 text-sm text-zinc-400">Kč / měsíc</span>
            </div>
            <p className="mt-4 text-sm text-zinc-400">
              Kompletní řešení pro ty, kteří chtějí maximum z RIGICOM.
            </p>
            <ul className="mt-6 flex flex-col gap-3 flex-1">
              {premiumFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-zinc-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs text-indigo-400">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="relative z-10 mt-8">
              <MovingBorderButton
                as="button"
                borderRadius="0.75rem"
                containerClassName="h-12 w-full"
                borderClassName="bg-[radial-gradient(#6366f1_40%,transparent_60%)]"
                className="border-indigo-900/50 bg-black/80 text-sm font-medium text-white"
              >
                Začít s kompletním systémem
              </MovingBorderButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Why Us ──────────────────────────────────────────────────────────────────

const reasons = [
  { emoji: "⚡", title: "Vše v jednom",         desc: "Žádné kombinování nástrojů. Jeden systém pro celé podnikání."       },
  { emoji: "🎯", title: "Jednoduché ovládání",  desc: "Bez technických znalostí. Zvládne každý."                           },
  { emoji: "🤖", title: "Moderní AI marketing", desc: "AI + sociální sítě. Marketing, který pracuje za tebe."              },
  { emoji: "🤝", title: "Osobní přístup",       desc: "Rychlé nasazení a podpora od skutečných lidí."                     },
];

export function WhyUsSection() {
  return (
    <section id="whyus" className="snap-start min-h-screen relative bg-black py-24 text-white overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-1/2 h-100 w-100 -translate-y-1/2 rounded-full bg-indigo-900/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0" style={gridBg} />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
            Proč právě my?
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Nejsme agentura.{" "}
            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Jsme partner.
            </span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-zinc-400">
            Partner, který ti pomůže růst. Na vaší straně od prvního dne.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group rounded-2xl border border-white/[0.07] bg-white/3 p-6 backdrop-blur-sm transition-colors hover:border-indigo-500/20 hover:bg-white/6"
            >
              <span className="mb-4 block text-3xl">{r.emoji}</span>
              <h3 className="mb-2 text-sm font-semibold text-white">{r.title}</h3>
              <p className="text-xs leading-relaxed text-zinc-500">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────

export function CTASection() {
  return (
    <section id="cta" className="snap-start min-h-screen relative bg-black py-32 text-white overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-175 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-800/15 blur-[180px]" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-indigo-950/10 to-transparent" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
            Začni ještě dnes
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
            <span className="bg-linear-to-br from-white via-white to-zinc-400 bg-clip-text text-transparent">
              První výsledky{" "}
            </span>
            <span className="bg-linear-to-br from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              během pár dní.
            </span>
          </h2>

          <p className="mt-6 text-lg text-zinc-400">
            Vyzkoušej RIGICOM a posuň své podnikání na novou úroveň.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MovingBorderButton
              as="button"
              borderRadius="9999px"
              containerClassName="h-14 w-72"
              borderClassName="bg-[radial-gradient(#6366f1_40%,transparent_60%)]"
              className="border-indigo-900/50 bg-black/80 px-8 text-base font-semibold text-white"
            >
              Vyzkoušej RIGICOM →
            </MovingBorderButton>
            <button
              className="rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-base font-medium text-zinc-300 backdrop-blur-sm transition-colors hover:bg-white/10 hover:text-white"
            >
              Kontaktujte nás
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
