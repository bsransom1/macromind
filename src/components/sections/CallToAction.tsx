import { Building2, GraduationCap, Shield } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GlowCard from "@/components/ui/GlowCard";
import SectionLabel from "@/components/ui/SectionLabel";

const TILES = [
  {
    icon: Building2,
    title: "Institutional Investors",
    body: "Review our 23-patent omnibus and full IP protection strategy.",
    link: "Request Brief \u2192",
    href: "mailto:invest@macromind.dev?subject=Investor%20Brief%20Request",
  },
  {
    icon: Shield,
    title: "Fortune 500 / CISO",
    body: "Schedule a 30-minute technical architecture review with our engineering team.",
    link: "Book Architecture Review \u2192",
    href: "mailto:ciso@macromind.dev?subject=Architecture%20Review",
  },
  {
    icon: GraduationCap,
    title: "Universities & Government",
    body: "Discuss sovereign node deployment, data residency, and the self-funding research loop.",
    link: "Discuss Deployment \u2192",
    href: "mailto:gov@macromind.dev?subject=Sovereign%20Deployment",
  },
] as const;

export default function CallToAction() {
  return (
    <section id="cta" className="w-full bg-surface py-36">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <AnimatedSection>
          <SectionLabel>Secure Your Sector</SectionLabel>

          <h2 className="mt-4 font-heading text-4xl font-bold leading-tight md:text-[3.2rem]">
            <span className="text-textPrimary">
              The infrastructure of the future
              <br />
              isn&apos;t being built in a desert.
            </span>
            <br />
            <span className="bg-gradient-to-r from-mint to-violet bg-clip-text text-transparent">
              It&apos;s sitting on your desk.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-textMuted">
            Macromind is currently onboarding qualified institutional investors,
            Fortune 500 enterprise pilots, and university sovereign node
            deployments.
          </p>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TILES.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <AnimatedSection key={tile.title} delay={i * 0.1}>
                <GlowCard className="h-full">
                  <div className="p-6 text-left">
                    <Icon className="h-5 w-5 text-mint" strokeWidth={1.5} />
                    <h4 className="mt-3 font-heading font-semibold">
                      {tile.title}
                    </h4>
                    <p className="mt-2 text-sm text-textMuted">{tile.body}</p>
                    <a
                      href={tile.href}
                      className="mt-4 inline-block text-sm text-mint transition-colors hover:underline"
                    >
                      {tile.link}
                    </a>
                  </div>
                </GlowCard>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.2}>
          <a
            href="mailto:brief@macromind.dev?subject=Technical%20Brief%20Request"
            className="mt-12 inline-block rounded-full bg-mint px-10 py-4 text-lg font-semibold text-bg transition-all duration-300 hover:scale-[1.02] hover:shadow-glowStrong"
          >
            Request Technical Brief
          </a>
          <p className="mt-6 text-xs text-textDim">
            Minimum credentials required for institutional access. All inquiries
            reviewed by the Macromind founding team.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
