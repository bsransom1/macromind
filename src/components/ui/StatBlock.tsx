import { memo } from "react";

type Props = {
  value: string;
  label: string;
  sublabel?: string;
};

function StatBlockInner({ value, label, sublabel }: Props) {
  return (
    <div>
      <div className="font-heading text-5xl font-bold tabular-nums text-mint md:text-6xl">
        {value}
      </div>
      <p className="mt-2 font-body text-sm leading-snug text-textMuted">
        {label}
      </p>
      {sublabel && (
        <p className="mt-1 text-xs text-textDim">{sublabel}</p>
      )}
    </div>
  );
}

export default memo(StatBlockInner);
