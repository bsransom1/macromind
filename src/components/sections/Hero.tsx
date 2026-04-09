"use client";

import dynamic from "next/dynamic";
import { m } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

const ParticleMesh = dynamic(
  () => import("@/components/canvas/ParticleMesh"),
  { ssr: false },
);

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bg">
      <ParticleMesh />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(123,97,255,0.05)_0%,transparent_70%)]" />

      <a
        href="#"
        className="absolute left-6 top-6 z-10 font-heading text-sm font-bold tracking-[0.16em] text-textPrimary md:left-8 md:top-8"
        aria-label="Macromind"
      >
        MACROMIND
      </a>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <SectionLabel>The Human-Rooted Federation</SectionLabel>

        <h1 className="mt-4 font-heading text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[1.1]">
          AI Infrastructure That
          <br />
          <span className="bg-gradient-to-r from-mint to-violet bg-clip-text text-transparent">
            Cannot Betray You
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl font-body text-lg leading-relaxed text-textMuted md:text-xl">
          Macromind builds the world&apos;s first AI compute network anchored
          to the laws of physics. Every node is tethered to a unique silicon
          fingerprint. Every connection requires a human heartbeat. The network
          physically cannot operate without you.
        </p>

        <div className="mx-auto mt-10 flex items-center justify-center gap-3 text-xs text-textDim">
          <span className="font-mono">23 Patents</span>
          <span className="text-textDim/40">·</span>
          <span className="font-mono">Silicon-Anchored</span>
          <span className="text-textDim/40">·</span>
          <span className="font-mono">Post-Quantum Ready</span>
          <span className="text-textDim/40">·</span>
          <span className="font-mono">Human-Tethered</span>
        </div>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <a
            href="#cta"
            className="rounded-full bg-mint px-7 py-3.5 font-body font-semibold text-bg transition-all duration-300 hover:scale-[1.02] hover:shadow-glowStrong"
          >
            Request Technical Brief
          </a>
          <a
            href="#architecture"
            className="rounded-full border border-mint/35 px-7 py-3.5 font-body font-semibold text-mint transition-all duration-300 hover:border-mint hover:bg-mint/5"
          >
            View Architecture Docs
          </a>
        </div>
      </div>

      <m.div
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-textDim"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <ChevronDown className="h-5 w-5" strokeWidth={1.5} />
      </m.div>
    </section>
  );
}
