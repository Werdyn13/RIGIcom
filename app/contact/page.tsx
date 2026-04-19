"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { MovingBorderButton } from "@/components/ui/moving-border";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { AceInput } from "@/components/ui/ace-input";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" as const },
  }),
};

const contactDetails = [
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75" />
      </svg>
    ),
    label: "Email",
    value: "contact@rigicom.cz",
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    label: "Telefonní číslo",
    value: "+420 xxx xxx xxx",
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Adresa",
    value: "Zatím nebyl registrovaná",
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Provozní doba",
    value: "Po – Pá, 7:00 – 15:30",
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-start overflow-hidden bg-black text-white">
      {/* Aceternity Background Beams */}
      <BackgroundBeams />

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24">
        {/* Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-400 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            Napište nám
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-5xl font-bold tracking-tight sm:text-7xl"
          >
            <span className="bg-linear-to-br from-white via-white to-zinc-400 bg-clip-text text-transparent">
              Kontaktujte{" "}
            </span>
            <span className="bg-linear-to-br from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Nás
            </span>
          </motion.h1>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-2 max-w-lg"
          >
            <TextGenerateEffect
              words="Máte otázku, nápad na projekt nebo nás jen chcete pozdravit? Rádi od vás uslyšíme."
              className="mt-0! font-normal!"
              duration={0.3}
            />
          </motion.div>
        </div>

        {/* Two-column layout */}
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Left — contact info */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col gap-5 lg:col-span-2"
          >
            {contactDetails.map((item, i) => (
              <div
                key={i}
                className="group flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/3 p-5 backdrop-blur-sm transition-colors hover:border-indigo-500/30 hover:bg-white/6"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-indigo-500/10 text-indigo-400 transition-colors group-hover:bg-indigo-500/20">
                  {item.icon}
                </div>
                <div>
                  <p className="mb-0.5 text-xs font-medium uppercase tracking-widest text-zinc-500">
                    {item.label}
                  </p>
                  <p className="text-sm text-zinc-200">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="rounded-2xl border border-white/[0.07] bg-white/3 p-5 backdrop-blur-sm">
              <p className="mb-4 text-xs font-medium uppercase tracking-widest text-zinc-500">
                Sledujte Nás
              </p>
              <div className="flex gap-3">
                {["X", "GitHub", "Instagram"].map((s) => (
                  <button
                    key={s}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl border border-white/[0.07] bg-white/3 p-8 backdrop-blur-sm">
              {sent ? (
                <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/10">
                    <svg className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-semibold text-white">Zpráva odeslána!</h2>
                  <p className="text-sm text-zinc-400">Ozveme se Vám co nejdříve.</p>
                  <button
                    onClick={() => { setSent(false); setFormState({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-2 text-xs text-indigo-400 underline underline-offset-4 hover:text-indigo-300"
                  >
                    Poslat další zprávu
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                        Jméno
                      </label>
                      <AceInput
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        placeholder="Adam Novák"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                        Email
                      </label>
                      <AceInput
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        placeholder="adam.novak@example.cz"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                      Předmět
                    </label>
                    <AceInput
                      name="subject"
                      value={formState.subject}
                      onChange={handleChange}
                      required
                      placeholder="O čem píšete?"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                      Zpráva
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Napište nám, co Vás zajímá"
                      className="resize-none rounded-md border-none bg-zinc-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition duration-400 w-full"
                    />
                  </div>

                  {/* Aceternity Moving Border submit button */}
                  <MovingBorderButton
                    as="button"
                    type="submit"
                    borderRadius="0.75rem"
                    containerClassName="h-12 w-full"
                    borderClassName="bg-[radial-gradient(#6366f1_40%,transparent_60%)]"
                    className="border-indigo-900/50 bg-black/80 text-sm font-medium text-white"
                  >
                    Poslat zprávu
                    <svg
                      className="ml-2 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 12 3.269 3.125A59.769 59.769 0 0121.485 12 59.768 59.768 0 013.27 20.875L5.999 12zm0 0h7.5"
                      />
                    </svg>
                  </MovingBorderButton>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black to-transparent" />
    </div>
  );
}
