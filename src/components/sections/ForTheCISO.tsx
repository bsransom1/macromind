import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import TechTag from "@/components/ui/TechTag";
import DashboardMockup from "@/components/demos/DashboardMockup";

const ROWS = [
  {
    title: "Zero Insider Threat \u2014 Mathematically Enforced",
    body: "In legacy architecture, one rogue sysadmin with root credentials can hold infrastructure hostage. Macromind\u2019s Privilege Decoupling separates liveliness authority (heartbeat) from root authority (model control). No single employee \u2014 not the infrastructure director \u2014 can unilaterally alter the network or demand ransom. A CISO can prove this to any auditor with a cryptographic receipt, not a policy document.",
    tag: "Privilege Decoupling \u00B7 M-of-N Quorums \u00B7 PoLP",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6">
        <path d="M8 20C8 20 12 14 16 14" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
        <path d="M32 20C32 20 28 14 24 14" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
        <path d="M8 20C8 20 12 26 16 26" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
        <path d="M32 20C32 20 28 26 24 26" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
        <line x1="17" y1="18" x2="23" y2="22" stroke="#00FFB2" strokeWidth={1.2} opacity={0.3} strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    title: "VM Theft and Environment Cloning \u2014 Eradicated",
    body: "The enterprise nightmare: a malicious insider copies a VM image to a rogue server and reverse-engineers your proprietary model weights. Macromind\u2019s System-State Gated Key Derivation (SSGKD) binds decryption keys to the thermodynamic noise of a specific physical chip. Copy the drive. Copy the software. It will never execute. The keys are atomic \u2014 tethered to the original silicon.",
    tag: "SSGKD \u00B7 Anti-Emulation \u00B7 Silicon-Bound Execution",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6">
        <rect x="8" y="8" width="24" height="24" rx="3" stroke="#00FFB2" strokeWidth={1.5} />
        <line x1="10" y1="10" x2="30" y2="30" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
        <line x1="30" y1="10" x2="10" y2="30" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "GDPR Article 17 \u2014 Solved at Silicon Level",
    body: "Unlearning a user from a centralized LLM requires a multi-million-dollar retraining cycle. Macromind segregates all personal behavioral telemetry into hardware-anchored LoRA adapters, bound to the local Silicon Seed. When a user invokes Right to be Forgotten, the hardware executes a Cryptographic Unlearning event \u2014 a physical zeroization of the LoRA adapter. The data is not deleted from a database. It is rendered into thermodynamic noise. Hand the auditor the proof.",
    tag: "LoRA Partitioning \u00B7 Crypto-Shredding \u00B7 P11 LoRAMerging",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6">
        <rect x="10" y="6" width="20" height="28" rx="2" stroke="#00FFB2" strokeWidth={1.5} />
        <path d="M16 18L24 18M16 22L22 22" stroke="#00FFB2" strokeWidth={1} opacity={0.5} strokeLinecap="round" />
        <path d="M18 30L22 26" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
        <path d="M22 30L18 26" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Full EDR Visibility Without Breaking Encryption",
    body: "The classic CISO dilemma with edge computing: encrypted tunnels create Shadow IT blind spots. Macromind\u2019s eBPF Telemetry Mirroring duplicates routing metadata directly to your existing SIEM \u2014 Splunk, CrowdStrike, whatever you run \u2014 without exposing post-quantum encrypted AI payloads. Zero-trust visibility. Zero payload compromise.",
    tag: "eBPF Telemetry Mirroring \u00B7 SIEM Integration \u00B7 P08",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6">
        <circle cx="20" cy="18" r="8" stroke="#00FFB2" strokeWidth={1.5} />
        <circle cx="20" cy="18" r="3" stroke="#00FFB2" strokeWidth={1.2} />
        <path d="M12 28C12 28 16 32 20 32S28 28 28 28" stroke="#00FFB2" strokeWidth={1.2} strokeLinecap="round" opacity={0.5} />
      </svg>
    ),
  },
  {
    title: "Continuous Validation \u2014 Not Point-in-Time Auth",
    body: "Legacy security authenticates at boot and trusts until logout. Macromind\u2019s Cyclical Infrastructure Hygiene Protocol (CIHP) runs a continuous hardware attestation loop. Anomalous memory behavior, hypervisor tampering, unauthorized privilege escalation \u2014 any of these fail the attestation and trigger an immediate hardware quarantine. No slow EDR response cycle. The silicon acts before the software can.",
    tag: "CIHP \u00B7 Continuous Attestation \u00B7 Hardware Quarantine",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6">
        <circle cx="20" cy="20" r="12" stroke="#00FFB2" strokeWidth={1.5} />
        <path d="M20 12V20L25 25" stroke="#00FFB2" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 14A13 13 0 0 1 34 20" stroke="#00FFB2" strokeWidth={1.2} strokeLinecap="round" opacity={0.4} />
      </svg>
    ),
  },
  {
    title: "Post-Quantum Secure \u2014 Including Your $25 HDMI Stick",
    body: "Most PQC transitions require devices to run zk-STARK proofs that demand gigabytes of RAM. Billions of legacy IoT devices will never qualify. Macromind\u2019s Delegated ZK-Proving offloads the heavy math to upstream Semantic Spokes. The edge device handles a lightweight PQ-KEM encapsulation. The mesh handles the rollup. Every device \u2014 regardless of age or architecture \u2014 becomes quantum-secure the moment it joins the network.",
    tag: "Delegated ZK-Proving \u00B7 PQ-KEM Kyber \u00B7 0-RTT PQ-QUIC",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6">
        <circle cx="20" cy="20" r="6" stroke="#00FFB2" strokeWidth={1.3} />
        <circle cx="20" cy="20" r="12" stroke="#00FFB2" strokeWidth={1} opacity={0.35} />
        <ellipse cx="20" cy="20" rx="12" ry="4" stroke="#00FFB2" strokeWidth={1} opacity={0.35} transform="rotate(60 20 20)" />
        <ellipse cx="20" cy="20" rx="12" ry="4" stroke="#00FFB2" strokeWidth={1} opacity={0.35} transform="rotate(-60 20 20)" />
        <circle cx="20" cy="20" r="1.5" fill="#00FFB2" />
      </svg>
    ),
  },
] as const;

export default function ForTheCISO() {
  return (
    <section className="w-full bg-surface py-28">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection className="mb-16">
          <SectionLabel>Enterprise Trust Layer</SectionLabel>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Built for the Board Room.
            <br />
            Enforced at the Physics Layer.
          </h2>
          <p className="mt-4 max-w-2xl text-textMuted">
            For Fortune 500 CISOs, decentralized networks have historically
            meant unmanageable risk. The Human-Rooted Federation resolves every
            standard enterprise objection &mdash; not with policy, with math.
          </p>
        </AnimatedSection>

        <div className="flex flex-col divide-y divide-white/[0.04]">
          {ROWS.map((row, i) => (
            <AnimatedSection key={row.title} delay={i * 0.08}>
              <div className="flex flex-col items-start gap-6 py-10 sm:flex-row sm:gap-8">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-mint/15 bg-mint/[0.08]">
                  {row.icon}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {row.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-textMuted">
                    {row.body}
                  </p>
                  <TechTag>{row.tag}</TechTag>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="mt-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-textDim">
            Product Preview &mdash; Sovereign Dashboard
          </p>
          <DashboardMockup />
        </AnimatedSection>
      </div>
    </section>
  );
}
