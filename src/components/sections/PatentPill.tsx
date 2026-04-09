"use client";

import { m, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import type { Patent } from "@/lib/patents";

export default function PatentPill({ patent }: { patent: Patent }) {
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none), (pointer: coarse)").matches);
  }, []);

  const showTip = isTouch ? tapped : hovered;

  const onClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (isTouch) setTapped((p) => !p);
    },
    [isTouch],
  );

  useEffect(() => {
    if (!isTouch) return;
    const close = () => setTapped(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [isTouch]);

  return (
    <m.button
      type="button"
      className="relative cursor-pointer rounded-full border border-white/[0.07] bg-surface px-4 py-2 font-mono text-xs text-textMuted transition-all duration-200 hover:scale-[1.04] hover:border-mint/35 hover:bg-mintDim hover:text-mint hover:shadow-glow"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {patent.id} · {patent.keyword}
      <AnimatePresence>
        {showTip && (
          <m.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2.5 max-w-[220px] -translate-x-1/2 rounded-xl border border-mint/20 bg-surface2 p-3 text-left text-xs text-textPrimary shadow-glowMd"
          >
            {patent.summary}
          </m.div>
        )}
      </AnimatePresence>
    </m.button>
  );
}
