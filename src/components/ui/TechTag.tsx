import { memo, type ReactNode } from "react";

function TechTagInner({ children }: { children: ReactNode }) {
  return (
    <span className="mt-5 inline-block rounded-full border border-mint/[0.12] bg-mint/[0.06] px-3 py-1 font-mono text-xs text-mint/60">
      {children}
    </span>
  );
}

export default memo(TechTagInner);
