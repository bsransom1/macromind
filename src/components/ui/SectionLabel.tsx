import { memo, type ReactNode } from "react";

function SectionLabelInner({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-mint">
      {children}
    </p>
  );
}

export default memo(SectionLabelInner);
