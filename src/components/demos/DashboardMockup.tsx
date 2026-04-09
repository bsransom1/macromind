"use client";

import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration: number, start: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame: number;
    const t0 = performance.now();
    const tick = (now: number) => {
      const elapsed = now - t0;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, start]);
  return value;
}

const EVENTS = [
  { time: "14:32:01", event: "PUF attestation passed", node: "node-0x7A3F", status: "ok" },
  { time: "14:32:00", event: "LoRA adapter zeroized (GDPR Art.17)", node: "node-0x1B22", status: "ok" },
  { time: "14:31:58", event: "XDP_DROP — KEM mismatch", node: "node-0x9E01", status: "warn" },
  { time: "14:31:55", event: "Quorum heartbeat refreshed (5/7)", node: "facility-EU-03", status: "ok" },
  { time: "14:31:52", event: "Gradient verified — Holographic Sentinel", node: "node-0x44CF", status: "ok" },
  { time: "14:31:49", event: "New node joined mesh", node: "node-0xB891", status: "ok" },
] as const;

export default function DashboardMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const nodes = useCountUp(12847, 2000, isInView);
  const tflops = useCountUp(1800000, 2200, isInView);
  const threats = useCountUp(342, 1800, isInView);
  const uptime = useCountUp(9999, 1500, isInView);
  const [visibleEvents, setVisibleEvents] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timers: NodeJS.Timeout[] = [];
    EVENTS.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleEvents(i + 1), 1200 + i * 400));
    });
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="overflow-hidden rounded-card border border-white/[0.06] bg-[#06060E]"
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-mint" />
          <span className="font-mono text-[10px] text-textMuted">
            MACROMIND SOVEREIGN DASHBOARD
          </span>
        </div>
        <span className="font-mono text-[10px] text-textDim">LIVE</span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-white/[0.03] md:grid-cols-4">
        {[
          { label: "Active Nodes", value: nodes.toLocaleString(), suffix: "" },
          { label: "Network TFLOPS", value: (tflops / 1000).toFixed(0) + "K", suffix: "" },
          { label: "Threats Blocked (24h)", value: threats.toLocaleString(), suffix: "" },
          { label: "Uptime", value: (uptime / 100).toFixed(2) + "%", suffix: "" },
        ].map((stat) => (
          <div key={stat.label} className="bg-[#06060E] p-4">
            <p className="font-mono text-[9px] uppercase tracking-wider text-textDim">
              {stat.label}
            </p>
            <p className="mt-1 font-heading text-xl font-bold tabular-nums text-mint md:text-2xl">
              {stat.value}
              {stat.suffix}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.04] px-4 py-3">
        <p className="mb-2 font-mono text-[9px] uppercase tracking-wider text-textDim">
          Event Feed — eBPF Telemetry Mirror → SIEM
        </p>
        <div className="flex flex-col gap-0.5">
          {EVENTS.slice(0, visibleEvents).map((evt, i) => (
            <m.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex items-center gap-3 rounded-md px-2 py-1.5 font-mono text-[11px] transition-colors hover:bg-white/[0.02]"
            >
              <span className="shrink-0 text-textDim">{evt.time}</span>
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  evt.status === "ok" ? "bg-mint/60" : "bg-danger/60"
                }`}
              />
              <span
                className={
                  evt.status === "ok" ? "text-textMuted" : "text-danger/80"
                }
              >
                {evt.event}
              </span>
              <span className="ml-auto shrink-0 text-textDim">
                {evt.node}
              </span>
            </m.div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.04] px-4 py-2 text-textDim">
        <span className="font-mono text-[9px]">
          Quadripartite Bond: ALL PASSING
        </span>
        <div className="flex gap-1">
          {["PUF", "TTL", "CIHP", "KEM"].map((bond) => (
            <span
              key={bond}
              className="rounded bg-mint/10 px-1.5 py-0.5 font-mono text-[8px] text-mint/70"
            >
              {bond} ✓
            </span>
          ))}
        </div>
      </div>
    </m.div>
  );
}
