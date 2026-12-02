"use client";

import { useIsDecember } from "@/lib/use-is-december";

type Flake = {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  opacity: number;
};

/** Deterministic pseudo-random so flakes are identical on server and client. */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function makeFlakes(count: number): Flake[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: rand(i * 4 + 1) * 100,
    top: rand(i * 4 + 2) * 100,
    size: 3 + rand(i * 4 + 3) * 5,
    delay: -rand(i * 4 + 4) * 20,
    duration: 16 + rand(i * 4 + 5) * 16,
    drift: (rand(i * 4 + 6) - 0.5) * 80,
    opacity: 0.35 + rand(i * 4 + 7) * 0.45,
  }));
}

const flakes = makeFlakes(32);

/** Gentle falling snow — only renders in December; hidden for reduced motion via CSS. */
export function Snowfall() {
  const isDecember = useIsDecember();
  if (!isDecember) return null;

  return (
    <div
      id="snowfall"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            boxShadow: "0 0 6px rgba(255,255,255,0.8)",
            animation: `snow-fall ${f.duration}s linear ${f.delay}s infinite`,
            ["--snow-drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
