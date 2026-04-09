"use client";

import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const LINES: { text: string; color: string; delay: number }[] = [
  { text: "$ sovereign-shield --monitor eth0", color: "text-textMuted", delay: 0 },
  { text: "▸ Layer-0 XDP hook active on eth0", color: "text-mint/70", delay: 600 },
  { text: "▸ Quadripartite Bond verification enabled", color: "text-mint/70", delay: 1000 },
  { text: "▸ Listening...", color: "text-textDim", delay: 1500 },
  { text: "", color: "", delay: 2200 },
  { text: "┌─ INGRESS PACKET ─────────────────────────────┐", color: "text-textDim", delay: 2400 },
  { text: "│ src: 203.0.113.42:8443  →  dst: 10.0.1.7:443", color: "text-textMuted", delay: 2700 },
  { text: "│ proto: PQ-QUIC/ML-KEM-768  size: 1,284 bytes", color: "text-textMuted", delay: 3000 },
  { text: "└──────────────────────────────────────────────┘", color: "text-textDim", delay: 3200 },
  { text: "", color: "", delay: 3500 },
  { text: "  ① Silicon Seed (PUF) ............ ✓ VALID", color: "text-mint", delay: 3700 },
  { text: "  ② Sentience TTL ................. ✓ 6d 14h remaining", color: "text-mint", delay: 4100 },
  { text: "  ③ CIHP Attestation .............. ✓ HEALTHY", color: "text-mint", delay: 4500 },
  { text: "  ④ Payload Encryption ............ ✗ KEM MISMATCH", color: "text-danger", delay: 5000 },
  { text: "", color: "", delay: 5500 },
  { text: "  ⚡ XDP_DROP executed — 0.8μs — zero-copy", color: "text-danger", delay: 5800 },
  { text: "  → Packet killed at driver. Never reached CPU.", color: "text-textMuted", delay: 6300 },
  { text: "  → Node quarantined. CISO SIEM notified via eBPF mirror.", color: "text-textMuted", delay: 6800 },
  { text: "", color: "", delay: 7300 },
  { text: "▸ Resuming monitor...", color: "text-mint/50", delay: 7600 },
];

export default function TerminalDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timers: NodeJS.Timeout[] = [];
    LINES.forEach((line, i) => {
      timers.push(
        setTimeout(() => setVisibleCount(i + 1), line.delay),
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="overflow-hidden rounded-card border border-white/[0.06] bg-[#06060E] shadow-lg"
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <div className="h-2.5 w-2.5 rounded-full bg-danger/60" />
        <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/40" />
        <div className="h-2.5 w-2.5 rounded-full bg-mint/40" />
        <span className="ml-2 font-mono text-[10px] text-textDim">
          sovereign-shield — eth0 — live
        </span>
      </div>

      <div className="h-[380px] overflow-y-auto p-4 font-mono text-xs leading-relaxed md:h-[420px] md:text-[13px]">
        {LINES.slice(0, visibleCount).map((line, i) => (
          <div
            key={i}
            className={`${line.color} ${line.text === "" ? "h-3" : ""}`}
          >
            {line.text}
            {i === visibleCount - 1 && line.text !== "" && (
              <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-mint/70" />
            )}
          </div>
        ))}
      </div>
    </m.div>
  );
}
