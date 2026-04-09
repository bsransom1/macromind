const TECH_LINKS = [
  "Silicon Seed",
  "Sovereign Shield",
  "Proof of Yield",
  "Patent Portfolio",
] as const;

const ENTERPRISE_LINKS = [
  "CISO Overview",
  "Architecture Brief",
  "GDPR Compliance",
  "EDR Integration",
] as const;

const COMPANY_LINKS = [
  "About Macromind",
  "Carter Ransom (Inventor)",
  "Contact",
  "Press",
] as const;

function FooterLinkGroup({
  heading,
  links,
}: {
  heading: string;
  links: readonly string[];
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-medium uppercase tracking-widest text-textDim">
        {heading}
      </p>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm text-textMuted transition-colors hover:text-mint"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-bg py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="font-heading text-xl font-bold tracking-wide text-textPrimary">
              MACROMIND
            </p>
            <p className="mt-1 text-xs text-textDim">
              Hardware-Anchored &middot; Biometrically Tethered &middot;
              Quantum-Safe
            </p>
          </div>

          <div className="hidden gap-12 md:flex">
            <FooterLinkGroup heading="Technology" links={TECH_LINKS} />
            <FooterLinkGroup heading="Enterprise" links={ENTERPRISE_LINKS} />
            <FooterLinkGroup heading="Company" links={COMPANY_LINKS} />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.04] pt-8 text-xs text-textDim">
          <span>&copy; 2026 Macromind DevCo PBC. All rights reserved.</span>
          <span className="hidden text-center sm:inline">
            23 Patents Filed &middot; March 2026 &middot; Inventor: Carter
            Ransom
          </span>
          <span>Silicon Sovereignty</span>
        </div>
      </div>
    </footer>
  );
}
