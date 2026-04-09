import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowCard from "@/components/ui/GlowCard";
import SectionLabel from "@/components/ui/SectionLabel";
import TechTag from "@/components/ui/TechTag";

const COLUMNS = [
  {
    stat: "2030",
    label: "RSA/ECC becomes breakable",
    body: "Quantum computers will break today\u2019s public-key encryption. Every device running RSA or ECC becomes a permanent liability \u2014 and most cannot upgrade their OS to run post-quantum algorithms.",
    tag: "ML-KEM / ML-DSA \u00B7 NIST PQC Standard",
  },
  {
    stat: "Art.\u00A025",
    label: "GDPR Privacy by Design \u2014 impossible on legacy OS",
    body: "Existing operating systems grant the kernel total access to user data. No software patch can satisfy GDPR Article 25 on hardware that was never designed for it. The only real fix is underneath the OS.",
    tag: "Type-1 AI Supervisory Kernel \u00B7 FHLE Injection",
  },
  {
    stat: "$700B+",
    label: "Projected hyperscale capex by 2030",
    body: "The world cannot build data centers fast enough to meet AI demand. Meanwhile, 4.2 billion consumer devices sit idle 18 hours a day. The compute already exists \u2014 it just isn\u2019t connected.",
    tag: "Silicon Drilling \u00B7 Dark Hour Harvesting",
  },
] as const;

export default function ThreeWhys() {
  return (
    <section className="w-full bg-surface py-28">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection className="mb-20 text-center">
          <SectionLabel>The Triple-Axis Crisis</SectionLabel>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Three Cliffs. One Deadline.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-textMuted">
            The current AI stack is heading toward simultaneous failure on three
            independent axes. Macromind was built to absorb all three.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {COLUMNS.map((col, i) => (
            <AnimatedSection key={col.stat} delay={i * 0.15}>
              <GlowCard className="h-full">
                <div className="px-8 pb-10 pt-10">
                  <div className="font-heading text-5xl font-bold text-mint">
                    {col.stat}
                  </div>
                  <p className="mt-1 text-sm text-textMuted">{col.label}</p>
                  <div className="mb-4 mt-4 border-t border-white/5" />
                  <p className="leading-relaxed text-textMuted">{col.body}</p>
                  <TechTag>{col.tag}</TechTag>
                </div>
              </GlowCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
