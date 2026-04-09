import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { PATENTS } from "@/lib/patents";
import PatentPill from "@/components/sections/PatentPill";

const GROUPS = [
  { label: "Infrastructure Layer", filter: "infrastructure" as const },
  { label: "Intelligence Layer", filter: "intelligence" as const },
  { label: "Sovereign Economy Layer", filter: "economy" as const },
] as const;

export default function PatentWall() {
  return (
    <section className="bg-bg py-28">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection className="mb-16 text-center">
          <SectionLabel>Intellectual Property</SectionLabel>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            23 Patents.
            <br />
            Filed 48 Hours.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-textMuted">
            The full stack &mdash; from silicon identity to sovereign settlement
            &mdash; is protected. Filed March 11&ndash;12, 2026 by inventor
            Carter Ransom, Macromind DevCo PBC.
          </p>
        </AnimatedSection>

        {GROUPS.map((group) => (
          <AnimatedSection key={group.label} className="mb-10">
            <p className="mb-4 mt-2 font-mono text-xs uppercase tracking-widest text-textDim">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-3">
              {PATENTS.filter((p) => p.group === group.filter).map((p) => (
                <PatentPill key={p.id} patent={p} />
              ))}
            </div>
          </AnimatedSection>
        ))}

        <p className="mt-12 text-center text-xs text-textDim">
          &copy; 2026 Macromind DevCo PBC &middot; All patent rights reserved
          &middot; Carter Ransom, Inventor
        </p>
      </div>
    </section>
  );
}
