"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ContactSection } from "@/components/ContactSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Footer } from "@/components/Footer";
import {
  PainPointsSection,
  SolutionSection,
  StatsSection,
  AudienceSection,
  PricingSection,
  WhyUsSection,
  CTASection,
} from "@/components/LandingSections";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function Home() {
  return (
    <>
    <div className="snap-start relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black text-white">
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-150 w-150 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-100 w-100 rounded-full bg-violet-700/15 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-100 w-100 rounded-full bg-cyan-600/10 blur-[100px]" />

      {/* Content */}
      <main className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        {/* Logo */}
        <motion.div
          custom={-1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <Image
            src="/RIGICOM-logo-transparent.png"
            alt="RIGICOM logo"
            width={240}
            height={240}
            priority
            className="object-contain"
            style={{ height: 160, width: "auto" }}
          />
        </motion.div>

        {/* Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-400 backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Chytré řešení pro malé podnikatele
        </motion.div>

        {/* Heading */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-6xl font-bold tracking-tight sm:text-8xl"
        >
          <span className="bg-linear-to-br from-white via-white to-zinc-400 bg-clip-text text-transparent">
            RIGI
          </span>
          <span className="bg-linear-to-br from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            com
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-xl text-lg text-zinc-400"
        >
          Pomáháme živnostníkům a rodinným firmám získat zpět jejich čas
          <br />
          a budovat profesionální online prezentaci – jednoduše a dostupně.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-2 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="rounded-full bg-indigo-600 px-8 text-white hover:bg-indigo-500"
            asChild
          >
            <a>Vyzkoušet RIGICOM</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-white/10 bg-white/5 px-8 text-white backdrop-blur-sm hover:bg-white/10"
            asChild
          >
            <a>Zjistit více →</a>
          </Button>
        </motion.div>
      </main>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black to-transparent" />
    </div>
    <PainPointsSection />
    <SolutionSection />
    <HowItWorksSection />
    <StatsSection />
    <AudienceSection />
    <PricingSection />
    <WhyUsSection />
    <CTASection />
    <ContactSection />
    <Footer />
    </>
  );
}
