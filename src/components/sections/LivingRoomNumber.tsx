"use client";

import { m } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import StatBlock from "@/components/ui/StatBlock";
import DeviceMesh from "@/components/demos/DeviceMesh";

const BREAKDOWN = [
  { device: "1\u00D7 PlayStation 5", tflops: "10.28 TFLOPS" },
  { device: "2\u00D7 4K Smart TVs", tflops: "~8 TFLOPS" },
  { device: "2\u00D7 Amazon Firesticks", tflops: "~0.5 TFLOPS" },
  { device: "2\u00D7 Modern Laptops", tflops: "~8 TFLOPS" },
  { device: "Idle Clock Multiplier", tflops: "\u00D714.3 (18hr dark)" },
] as const;

export default function LivingRoomNumber() {
  return (
    <section className="w-full bg-surface py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <AnimatedSection>
            <SectionLabel>The Scale Proof</SectionLabel>
            <div className="font-heading text-[clamp(5rem,14vw,10rem)] font-bold leading-none tabular-nums text-mint">
              140
            </div>
            <div className="font-heading text-2xl text-textMuted">TFLOPS</div>
            <p className="mt-3 font-mono text-xs text-textDim">
              From one idle household. Per day.
            </p>

            <div className="mb-8 mt-8 border-t border-white/5" />

            <div className="flex flex-col">
              {BREAKDOWN.map((row) => (
                <div
                  key={row.device}
                  className="flex items-center justify-between border-b border-white/[0.04] py-3"
                >
                  <span className="text-sm text-textMuted">{row.device}</span>
                  <span className="font-mono text-sm text-mint/80">
                    {row.tflops}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              The World Already Built
              <br />
              Our Data Centers.
            </h2>
            <p className="mt-6 leading-relaxed text-textMuted">
              That single household &mdash; running background Silicon Drilling
              during idle hours &mdash; generates enough compute to power 50,000
              complex AI inference queries per day.
            </p>
            <p className="mt-4 leading-relaxed text-textMuted">
              There are over 100 million such households in the US alone.
              Macromind doesn&apos;t need to build new infrastructure. We
              activate the silicon the world has already paid for &mdash; using
              the carbon footprint already spent.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <StatBlock value="50K" label="AI queries / household / day" />
              <StatBlock value="100M" label="Addressable US households" />
              <StatBlock value="80%" label="Of device lifetime spent idle" />
              <StatBlock value="23" label="Patents protecting this stack" />
            </div>

            <div className="mt-12">
              <p className="mb-3 text-xs text-textDim">
                One device&apos;s 24-hour cycle
              </p>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface2">
                <div className="flex h-full">
                  <div className="h-full w-1/4 bg-surface2" />
                  <m.div
                    className="h-full w-3/4 bg-gradient-to-r from-mint/70 to-violet/70"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </div>
              <div className="mt-2 flex justify-between text-xs text-textDim">
                <span>Active (25%)</span>
                <span>Dark Hours &mdash; harvestable (75%)</span>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <DeviceMesh />
      </div>
    </section>
  );
}
