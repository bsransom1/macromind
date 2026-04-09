import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowCard from "@/components/ui/GlowCard";
import SectionLabel from "@/components/ui/SectionLabel";
import TechTag from "@/components/ui/TechTag";
import TerminalDemo from "@/components/demos/TerminalDemo";
import QuorumVisualizer from "@/components/demos/QuorumVisualizer";

const CARDS = [
  {
    title: "Physical Identity. Not Digital Identity.",
    body: "Every device generates a Silicon Seed \u2014 a cryptographic key extracted from the unique thermodynamic and electrical noise of its specific chip. This fingerprint cannot be copied because no two chips are physically identical. IAM roles can be stolen. Physics cannot.",
    tag: "PUF Key Derivation \u00B7 SSGKD \u00B7 Silicon Seed",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
        <path d="M20 4L33.5 12V28L20 36L6.5 28V12L20 4Z" stroke="#00FFB2" strokeWidth={1.5} strokeLinejoin="round" />
        <circle cx="20" cy="20" r="2.5" fill="#00FFB2" />
        <path d="M20 14V17.5M20 22.5V26M14 17L17 19M23 21L26 23M14 23L17 21M23 19L26 17" stroke="#00FFB2" strokeWidth={1} strokeLinecap="round" opacity={0.5} />
      </svg>
    ),
  },
  {
    title: "The Network Must Ask Permission Every 7 Days.",
    body: "Every node in the mesh holds a hardware-enforced cryptographic decay timer \u2014 the Proof-of-Sentience TTL. To keep its connection alive, the node requires a verified biometric ping from a human administrator. Miss the window \u2014 the hardware physically severs itself from the network. No override. No backdoor.",
    tag: "Proof-of-Sentience TTL \u00B7 Cryptographic Dead-Man\u2019s Switch",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
        <circle cx="20" cy="20" r="14" stroke="#00FFB2" strokeWidth={1.5} />
        <path d="M6 20H12M28 20H34" stroke="#00FFB2" strokeWidth={1} strokeLinecap="round" opacity={0.4} />
        <path d="M12 20C14 16 16 14 20 14S26 16 28 20C26 24 24 26 20 26S14 24 12 20Z" stroke="#00FFB2" strokeWidth={1.5} strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "No Single Person Can Hold the Network Hostage.",
    body: "The biometric keep-alive is distributed across a Threshold Sentience Quorum \u2014 a Council of Sentience. A 10,000-node facility might require 7 of 15 designated operators to submit proof within the rolling window. One rogue admin can be ignored. A coordinated attack on a geographically distributed quorum before a 7-day timer expires is logistically impossible.",
    tag: "M-of-N Threshold Quorums \u00B7 TSQ \u00B7 Privilege Decoupling",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
        <circle cx="8" cy="14" r="2.5" stroke="#00FFB2" strokeWidth={1.3} />
        <circle cx="20" cy="8" r="2.5" stroke="#00FFB2" strokeWidth={1.3} />
        <circle cx="32" cy="14" r="2.5" stroke="#00FFB2" strokeWidth={1.3} />
        <circle cx="14" cy="28" r="2.5" stroke="#00FFB2" strokeWidth={1.3} />
        <circle cx="26" cy="28" r="2.5" stroke="#00FFB2" strokeWidth={1.3} />
        <circle cx="32" cy="28" r="2.5" stroke="#00FFB2" strokeWidth={1.3} opacity={0.3} />
        <circle cx="8" cy="28" r="2.5" stroke="#00FFB2" strokeWidth={1.3} opacity={0.3} />
        <path d="M10 15L18 9M22 9L30 15M16 27L20 10M24 27L20 10M9 16L14 26M31 16L26 26" stroke="#00FFB2" strokeWidth={0.8} opacity={0.35} />
        <line x1="30" y1="26" x2="34" y2="30" stroke="#FF4D4D" strokeWidth={1.3} strokeLinecap="round" opacity={0.6} />
        <line x1="34" y1="26" x2="30" y2="30" stroke="#FF4D4D" strokeWidth={1.3} strokeLinecap="round" opacity={0.6} />
      </svg>
    ),
  },
  {
    title: "Threats Killed Before They Touch the CPU.",
    body: "The Sovereign Shield runs via eBPF directly at the XDP Layer-0 driver \u2014 before packet routing, before CPU allocation, before anything reaches the OS. If the Quadripartite Bond fails (invalid Silicon Seed, expired sentience TTL, CIHP health failure, or payload mismatch), the firewall executes a zero-copy XDP_DROP in microseconds. Software cannot intercept it. It happens in silicon.",
    tag: "eBPF/XDP \u00B7 Layer-0 \u00B7 CIHP \u00B7 Quadripartite Bond",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
        <path d="M20 4L34 12V26C34 30 28 36 20 38C12 36 6 30 6 26V12L20 4Z" stroke="#00FFB2" strokeWidth={1.5} strokeLinejoin="round" />
        <line x1="6" y1="22" x2="34" y2="22" stroke="#00FFB2" strokeWidth={1} opacity={0.5} />
        <path d="M18 28L22 32L18 28L14 24" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
      </svg>
    ),
  },
] as const;

const BOND_CHIPS = [
  "\u2460 Silicon Seed (PUF Identity)",
  "\u2461 Proof-of-Sentience TTL (Human Liveness)",
  "\u2462 CIHP Attestation (Continuous Health)",
  "\u2463 Payload Encryption (PQ-KEM)",
] as const;

export default function HowItWorks() {
  return (
    <section id="architecture" className="bg-bg py-28">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection className="mb-16">
          <SectionLabel>The Architecture</SectionLabel>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Four Physical Laws.
            <br />
            One Unbreakable Network.
          </h2>
          <p className="mt-4 max-w-2xl text-textMuted">
            The Macromind Sovereign Shield does not add a security layer on top
            of the software stack. It replaces the software trust model entirely
            with four hardware-enforced physical constraints &mdash; the
            Quadripartite Bond.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CARDS.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.1}>
              <GlowCard className="h-full">
                <div className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-mint/20 bg-mint/10">
                    {card.icon}
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-semibold">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-textMuted">
                    {card.body}
                  </p>
                  <TechTag>{card.tag}</TechTag>
                </div>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="mt-16">
          <div className="rounded-card border border-white/5 bg-surface p-8">
            <SectionLabel>The Quadripartite Bond</SectionLabel>
            <div className="mt-2 flex flex-wrap gap-3">
              {BOND_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-full border border-mint/15 bg-surface2 px-4 py-2 font-mono text-sm text-textMuted"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                  {chip}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-textDim">
              All four must pass simultaneously on every packet egress. Failure
              on any axis triggers an immediate hardware-level XDP_DROP. This is
              not a policy. It is a circuit.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <AnimatedSection delay={0.1}>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-textDim">
              Live Demo &mdash; Sovereign Shield Interception
            </p>
            <TerminalDemo />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-textDim">
              Try It &mdash; Revoke Operator Heartbeats
            </p>
            <QuorumVisualizer />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
