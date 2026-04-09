import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowCard from "@/components/ui/GlowCard";
import SectionLabel from "@/components/ui/SectionLabel";
import TechTag from "@/components/ui/TechTag";

const TIERS = [
  {
    badge: "01",
    title: "General Contributor",
    body: "Any user contributing idle compute + passive linguistic alignment from any device. Income stabilizing in emerging economies.",
    yield: "$5 \u2013 $15 USD / day",
    tag: "Proof-of-Yield \u00B7 Synthetic Battery",
  },
  {
    badge: "02",
    title: "Verified Professional",
    body: "A Japanese oncologist or German automotive engineer generates alignment gradients 20\u00D7 more valuable than general text. Their specific cultural and technical nuance cannot be synthesized by machines.",
    yield: "$150 \u2013 $500 USD / day",
    tag: "Sentience Entropy Coefficient \u00B7 Sovereign Geo-Premium",
  },
  {
    badge: "03",
    title: "Scarcity Zone Node",
    body: "The mesh automatically identifies regions where cultural context or legal framework alignment is absent from global models \u2014 and automatically increases yield for nodes filling those gaps.",
    yield: "Variable \u00B7 algorithmically priced",
    tag: "SovereignYield (P17) \u00B7 ComputeNegotiate (P18)",
  },
] as const;

const STEPS = [
  {
    title: "Device Idles",
    body: "Your PS5, Smart TV, or laptop enters background Silicon Drilling mode. No UX impact. No performance hit.",
  },
  {
    title: "Task Assigned via ComputeNegotiate (P18)",
    body: "The mesh\u2019s peer-to-peer bidding protocol assigns the optimal AI inference task to your node based on hardware capability and energy cost.",
  },
  {
    title: "Biometric Alignment Captured",
    body: "Implicit biological telemetry \u2014 haptic micro-jitters, trigger resistance, vocal prosody \u2014 is captured at the hardware boundary, vectorized, and anonymized. Raw biometrics never leave the device.",
  },
  {
    title: "Gradient Verified via Holographic Sentinel",
    body: "A hidden Byzantine trap-door task validates your node\u2019s output. Poisoned gradients are detected instantly. Bad actors are permanently exiled to the Global Exile Ledger.",
  },
  {
    title: "Synthetic Battery Credited",
    body: "Your yield is calculated using the Sentience Entropy Coefficient \u2014 your professional context, geographic scarcity value, and gradient quality \u2014 then settled instantly via Post-Settlement Zeroization.",
  },
] as const;

export default function ProofOfYield() {
  return (
    <section className="bg-bg py-28">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection className="mb-16 text-center">
          <SectionLabel>The Economic Engine</SectionLabel>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Proof of Yield.
            <br />
            Not Proof of Work.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-textMuted">
            Bitcoin burns energy to solve useless math. Macromind pays
            participants to solve model gradients &mdash; work that trains the
            world&apos;s AI while earning real economic yield.
          </p>
        </AnimatedSection>

        <div className="mt-4 grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            {TIERS.map((tier) => (
              <AnimatedSection key={tier.badge}>
                <GlowCard>
                  <div className="flex items-start gap-5 p-6">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint/10 font-mono text-xs text-mint">
                      {tier.badge}
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold">
                        {tier.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-textMuted">
                        {tier.body}
                      </p>
                      <p className="mt-3 font-mono text-sm text-mint">
                        {tier.yield}
                      </p>
                      <TechTag>{tier.tag}</TechTag>
                    </div>
                  </div>
                </GlowCard>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.15}>
            <h3 className="mb-8 font-heading text-xl font-semibold">
              How a Synthetic Battery Charges
            </h3>
            <div className="relative ml-1.5">
              <div className="absolute bottom-0 left-[5px] top-0 w-px bg-white/[0.06]" />
              <div className="flex flex-col gap-8">
                {STEPS.map((step, i) => (
                  <div key={i} className="relative flex gap-4">
                    <div className="relative z-10 mt-1.5 h-3 w-3 shrink-0 rounded-full bg-mint" />
                    <div>
                      <p className="text-sm font-semibold text-textPrimary">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-textMuted">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
