"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function GlowCard({ children, className }: Props) {
  return (
    <m.div
      className={`rounded-card border border-white/[0.06] bg-surface transition-all duration-[280ms] ease-out hover:border-mint/30 hover:bg-surface2 hover:shadow-glowMd ${className ?? ""}`}
    >
      {children}
    </m.div>
  );
}
