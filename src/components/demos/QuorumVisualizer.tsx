"use client";

import { m, AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";

type Operator = {
  id: number;
  label: string;
  location: string;
  active: boolean;
};

const INITIAL_OPS: Operator[] = [
  { id: 1, label: "Op-01", location: "Austin, TX", active: true },
  { id: 2, label: "Op-02", location: "Berlin, DE", active: true },
  { id: 3, label: "Op-03", location: "Tokyo, JP", active: true },
  { id: 4, label: "Op-04", location: "S\u00E3o Paulo, BR", active: true },
  { id: 5, label: "Op-05", location: "London, UK", active: true },
  { id: 6, label: "Op-06", location: "Singapore", active: true },
  { id: 7, label: "Op-07", location: "Sydney, AU", active: true },
];

const REQUIRED = 4;

export default function QuorumVisualizer() {
  const [operators, setOperators] = useState<Operator[]>(INITIAL_OPS);

  const activeCount = operators.filter((o) => o.active).length;
  const quorumMet = activeCount >= REQUIRED;

  const toggle = useCallback((id: number) => {
    setOperators((prev) =>
      prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o)),
    );
  }, []);

  const reset = useCallback(() => {
    setOperators(INITIAL_OPS);
  }, []);

  return (
    <div className="rounded-card border border-white/[0.06] bg-[#06060E] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-textDim">
            Interactive Demo
          </p>
          <p className="mt-1 font-heading text-sm font-semibold">
            Threshold Sentience Quorum
          </p>
        </div>
        <button
          onClick={reset}
          className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-textMuted transition-colors hover:border-mint/30 hover:text-mint"
        >
          Reset
        </button>
      </div>

      <p className="mb-5 text-xs leading-relaxed text-textMuted">
        This facility requires <span className="text-mint">{REQUIRED} of {operators.length}</span> operators
        to maintain their biometric heartbeat. Click any operator to revoke
        their proof. Drop below the threshold and the network severs itself.
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {operators.map((op) => (
          <button
            key={op.id}
            onClick={() => toggle(op.id)}
            className={`group relative flex flex-col items-center rounded-xl border p-3 transition-all duration-200 ${
              op.active
                ? "border-mint/20 bg-mint/[0.06] hover:border-mint/40"
                : "border-white/[0.04] bg-surface2/50 hover:border-danger/30"
            }`}
          >
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-200 ${
                op.active
                  ? "bg-mint/20 text-mint"
                  : "bg-surface2 text-textDim line-through"
              }`}
            >
              {op.id}
            </div>
            <span
              className={`mt-1.5 font-mono text-[9px] transition-colors ${
                op.active ? "text-textMuted" : "text-textDim"
              }`}
            >
              {op.label}
            </span>
            <span className="font-mono text-[8px] text-textDim">
              {op.location}
            </span>

            <m.div
              className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ${
                op.active ? "bg-mint" : "bg-danger/70"
              }`}
              animate={
                op.active
                  ? { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }
                  : { scale: 1, opacity: 0.7 }
              }
              transition={
                op.active
                  ? { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.2 }
              }
            />
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.04] bg-surface2/50 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            {operators.map((op) => (
              <div
                key={op.id}
                className={`h-1.5 w-4 rounded-full transition-colors duration-300 ${
                  op.active ? "bg-mint" : "bg-danger/50"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-xs text-textMuted">
            {activeCount}/{operators.length} heartbeats active
          </span>
        </div>

        <AnimatePresence mode="wait">
          {quorumMet ? (
            <m.span
              key="met"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="rounded-full bg-mint/10 px-3 py-1 font-mono text-xs font-semibold text-mint"
            >
              QUORUM MET ✓
            </m.span>
          ) : (
            <m.span
              key="fail"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="rounded-full bg-danger/10 px-3 py-1 font-mono text-xs font-semibold text-danger"
            >
              QUORUM FAILED — NETWORK SEVERED
            </m.span>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {!quorumMet && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-3 rounded-xl border border-danger/20 bg-danger/[0.06] px-4 py-3 text-xs leading-relaxed text-danger/80">
              Hardware Dead-Man&apos;s Switch activated. All nodes in this
              facility have physically severed their network connections.
              No software override exists. Re-establish {REQUIRED} human
              heartbeats to restore connectivity.
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
