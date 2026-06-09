import React, { useState } from "react";

/**
 * Accessible before/after comparison slider.
 *
 * Not currently shown on the site — we don't yet have a genuine "before" (dirty)
 * photo, and faking one would be dishonest. The moment you shoot a real pair of
 * the same vehicle/spot (messy → detailed), drop them in and render this:
 *
 *   import beforeImg from "../assets/featured/my-before.webp";
 *   import afterImg  from "../assets/featured/my-after.webp";
 *   <BeforeAfter before={beforeImg} after={afterImg} alt="Interior detail" />
 *
 * Then add a section in Home.tsx with a heading around it.
 */
export function BeforeAfter({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50); // 0–100, how much "after" is revealed

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden select-none bg-card">
      {/* After (full) */}
      <img
        src={after}
        alt={`${alt} — after`}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />
      {/* Before (clipped from the left) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt={`${alt} — before`}
          className="absolute inset-0 h-full object-cover"
          style={{ width: "100vw", maxWidth: "none" }}
          draggable={false}
        />
        <span className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold uppercase tracking-wider px-2 py-1">
          Before
        </span>
      </div>
      <span className="absolute top-3 right-3 bg-primary text-white text-xs font-bold uppercase tracking-wider px-2 py-1">
        After
      </span>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center text-black text-xs font-black">
          ◂▸
        </div>
      </div>

      {/* Range input: full-surface, keyboard + pointer accessible */}
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${alt}: drag to compare before and after`}
        className="absolute inset-0 w-full h-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
