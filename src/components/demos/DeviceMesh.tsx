"use client";

import { m, useInView } from "framer-motion";
import { useRef } from "react";

const DEVICES = [
  { id: "ps5", label: "PS5", x: 70, y: 55, tflops: "10.28 TF", icon: "M12 4v16M8 8h8M6 12h12", delay: 0.3 },
  { id: "tv1", label: "Smart TV", x: 200, y: 30, tflops: "4 TF", icon: "M4 6h24v14H4zM10 24h12", delay: 0.6 },
  { id: "tv2", label: "Smart TV", x: 330, y: 65, tflops: "4 TF", icon: "M4 6h24v14H4zM10 24h12", delay: 0.9 },
  { id: "laptop1", label: "Laptop", x: 135, y: 135, tflops: "4 TF", icon: "M4 6h24v12H4zM2 22h28", delay: 1.2 },
  { id: "laptop2", label: "Laptop", x: 265, y: 140, tflops: "4 TF", icon: "M4 6h24v12H4zM2 22h28", delay: 1.5 },
  { id: "stick1", label: "Firestick", x: 400, y: 120, tflops: "0.25 TF", icon: "M14 4v24M10 8h8", delay: 1.8 },
  { id: "stick2", label: "Firestick", x: 50, y: 145, tflops: "0.25 TF", icon: "M14 4v24M10 8h8", delay: 2.0 },
] as const;

const HUB = { x: 220, y: 95 };

export default function DeviceMesh() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div ref={ref} className="relative mt-10 w-full">
      <p className="mb-3 text-center font-mono text-xs text-textDim">
        One household &mdash; devices joining the mesh in real time
      </p>

      <div className="relative mx-auto aspect-[5/2] max-w-lg overflow-visible">
        <svg viewBox="0 0 460 180" fill="none" className="h-full w-full">
          {isInView &&
            DEVICES.map((d) => (
              <m.line
                key={`line-${d.id}`}
                x1={HUB.x}
                y1={HUB.y}
                x2={d.x + 16}
                y2={d.y + 10}
                stroke="#7B61FF"
                strokeWidth={1}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.25 }}
                transition={{ duration: 0.8, delay: d.delay + 0.2, ease: "easeOut" }}
              />
            ))}

          {isInView && (
            <m.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              <circle cx={HUB.x} cy={HUB.y} r="18" fill="#00FFB210" stroke="#00FFB2" strokeWidth={1} />
              <m.circle
                cx={HUB.x}
                cy={HUB.y}
                r="18"
                fill="none"
                stroke="#00FFB2"
                strokeWidth={0.5}
                initial={{ r: 18 }}
                animate={{ r: 30, opacity: [0.4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 2.5 }}
              />
              <text x={HUB.x} y={HUB.y + 1} textAnchor="middle" dominantBaseline="middle" fill="#00FFB2" fontSize="7" fontFamily="monospace" fontWeight="600">
                MESH
              </text>
            </m.g>
          )}

          {isInView &&
            DEVICES.map((d) => (
              <m.g
                key={d.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: d.delay, ease: "easeOut" }}
              >
                <rect
                  x={d.x}
                  y={d.y}
                  width="32"
                  height="22"
                  rx="4"
                  fill="#0F0F1E"
                  stroke="#00FFB240"
                  strokeWidth={0.8}
                />
                <text
                  x={d.x + 16}
                  y={d.y + 11}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#00FFB2"
                  fontSize="5"
                  fontFamily="monospace"
                  opacity={0.8}
                >
                  {d.label}
                </text>
                <text
                  x={d.x + 16}
                  y={d.y + 32}
                  textAnchor="middle"
                  fill="#6B7280"
                  fontSize="5"
                  fontFamily="monospace"
                >
                  {d.tflops}
                </text>

                <m.circle
                  cx={d.x + 28}
                  cy={d.y + 3}
                  r="2"
                  fill="#00FFB2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0.6] }}
                  transition={{ duration: 1.2, delay: d.delay + 0.6, ease: "easeOut" }}
                />
              </m.g>
            ))}
        </svg>
      </div>

      {isInView && (
        <m.p
          className="mt-4 text-center font-mono text-xs text-mint/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 0.6 }}
        >
          7 devices connected &middot; 140 TFLOPS harvestable &middot; Silicon
          Drilling active
        </m.p>
      )}
    </div>
  );
}
