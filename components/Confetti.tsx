"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const colors = ["#D8B98A", "#E6C99C", "#CFAE7C", "#E2C49A", "#D1B184"];
const pieces = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 8) * 0.08}s`,
  duration: `${2.4 + (index % 5) * 0.2}s`,
  drift: `${((index * 19) % 160) - 80}px`,
  color: colors[index % colors.length],
  rotation: `${(index % 2 ? 1 : -1) * (540 + (index % 4) * 180)}deg`,
}));

type ConfettiStyle = CSSProperties & {
  "--dog-fur": string;
  "--confetti-drift": string;
  "--confetti-rotation": string;
};

export default function Confetti() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((piece, index) => (
        <svg
          className="confetti-piece"
          key={index}
          viewBox="0 0 48 48"
          style={
            {
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              "--confetti-drift": piece.drift,
              "--confetti-rotation": piece.rotation,
              "--dog-fur": piece.color,
            } as ConfettiStyle
          }
        >
          <path
            fill="var(--dog-fur)"
            d="M15 13C10 6 4 8 5 17c.5 6 4 11 11 13l4-9zm18 0c5-7 11-5 10 4-.5 6-4 11-11 13l-4-9z"
          />
          <path
            fill="var(--dog-fur)"
            d="M24 7c-10 0-16 8-15 19 1 10 7 16 15 16s14-6 15-16C40 15 34 7 24 7"
          />
          <path fill="#FFF2DE" d="M15 29c0-5 5-7 9-4 4-3 9-1 9 4 0 5-4 8-9 8s-9-3-9-8" />
          <ellipse cx="18" cy="23" rx="1.8" ry="2.2" fill="#38291F" />
          <ellipse cx="30" cy="23" rx="1.8" ry="2.2" fill="#38291F" />
          <path fill="#38291F" d="M20 28c0-2 2-3 4-3s4 1 4 3l-4 3z" />
          <path
            d="M24 31v2m0 0c-1.5 2-3 2-4 1m4-1c1.5 2 3 2 4 1"
            fill="none"
            stroke="#38291F"
            strokeLinecap="round"
            strokeWidth="1.2"
          />
        </svg>
      ))}
    </div>
  );
}
