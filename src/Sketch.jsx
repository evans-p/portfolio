// Hand-drawn pieces: a rough-line filter, word marks, notes, brush edges and
// two original line drawings. Everything is plain SVG in currentColor.

export function SketchDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
      </defs>
    </svg>
  );
}

const MARKS = {
  circle:
    "M10 24 C 4 10, 38 3, 62 4 C 84 5, 99 12, 96 25 C 93 36, 62 39, 38 37 C 14 35, 1 29, 8 16 C 14 8, 34 3, 58 5",
  underline: "M2 34 C 18 30, 34 33, 52 31 S 84 29, 98 31",
  double: "M3 33 C 30 30, 60 33, 97 30 M8 38 C 34 35, 66 38, 92 36",
};

// Wraps words with a drawn circle or underline that draws itself on view.
export function Mark({ type = "underline", color = "green", children }) {
  return (
    <span className={`mark mark-${type} ink-${color}`}>
      {children}
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={MARKS[type]} pathLength="1" data-draw />
      </svg>
    </span>
  );
}

const ARROWS = {
  left: "M70 8 C 58 30, 40 38, 6 36 M16 26 L 5 36 L 18 44",
  down: "M10 4 C 14 22, 24 34, 40 40 M28 42 L 41 40 L 36 28",
  right: "M4 10 C 22 4, 46 8, 64 24 M50 26 L 65 25 L 62 11",
  up: "M40 44 C 30 30, 18 20, 8 6 M6 20 L 7 5 L 20 9",
};

// A short colored note with a drawn arrow pointing at something.
export function Note({ arrow = "left", color = "green", className = "", children }) {
  const arrowSvg = (
    <svg className="note-arrow" viewBox="0 0 72 48" aria-hidden="true" focusable="false">
      <path d={ARROWS[arrow]} pathLength="1" data-draw />
    </svg>
  );
  return (
    <p className={`note note-${arrow} ink-${color} ${className}`}>
      {(arrow === "left" || arrow === "up") && arrowSvg}
      <span>{children}</span>
      {(arrow === "right" || arrow === "down") && arrowSvg}
    </p>
  );
}

function brushPath(seed, w = 1440, h = 90) {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const pts = [];
  for (let x = 0; x <= w; x += 18) {
    const y =
      h * 0.5 +
      Math.sin(x / 260 + seed) * h * 0.16 +
      Math.sin(x / 90 + seed * 2) * h * 0.05 +
      (rnd() - 0.5) * h * 0.08;
    pts.push(`${x} ${y.toFixed(1)}`);
  }
  const streaks = [];
  for (let i = 0; i < 4; i++) {
    const x = rnd() * (w - 260);
    const len = 80 + rnd() * 220;
    const y = h * 0.28 + rnd() * h * 0.2;
    streaks.push(`M${x.toFixed(0)} ${y.toFixed(1)} C ${(x + len / 3).toFixed(0)} ${(y - 3).toFixed(1)}, ${(x + (2 * len) / 3).toFixed(0)} ${(y + 2).toFixed(1)}, ${(x + len).toFixed(0)} ${(y - 1).toFixed(1)}`);
  }
  return { fill: `M0 ${h} L${pts.join(" L")} L${w} ${h} Z`, streaks };
}

// A brush-stroke edge in the color of the section that follows it.
export function Edge({ color, seed = 7, flip = false }) {
  const { fill, streaks } = brushPath(seed);
  return (
    <svg
      className={flip ? "edge-brush flip" : "edge-brush"}
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ color }}
    >
      <path d={fill} fill="currentColor" />
      {streaks.map((d) => (
        <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      ))}
    </svg>
  );
}

// A desk: laptop with code, a mug, and a sticky note taken from Momento's to-do list.
export function DeskDrawing({ className = "" }) {
  return (
    <svg className={`drawing ${className}`} viewBox="0 96 440 186" role="img" aria-label="Line drawing of a laptop showing code, a mug of coffee and a sticky note reading: add caching with Redis.">
      <g filter="url(#rough)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="2.2" d="M8 266 C 120 260, 300 270, 432 262" />
        <path strokeWidth="1.2" d="M40 274 C 150 270, 260 276, 380 271" opacity=".5" />
        {/* laptop */}
        <path strokeWidth="2.4" d="M132 118 L 306 110 L 312 228 L 138 234 Z" />
        <path strokeWidth="1.4" d="M144 128 L 298 121 L 302 218 L 149 223 Z" opacity=".6" />
        <path strokeWidth="2.4" d="M112 238 L 334 230 L 356 252 C 300 256, 160 260, 92 258 Z" />
        <path strokeWidth="1.2" d="M150 246 L 300 241" opacity=".6" />
        {/* code on screen */}
        <g strokeWidth="2">
          <path d="M160 140 L 210 138" />
          <path d="M176 152 L 252 149" />
          <path d="M176 164 L 232 162" />
          <path d="M192 176 L 278 172" />
          <path d="M192 188 L 244 186" />
          <path d="M176 200 L 200 199" />
          <path d="M160 211 L 172 211" />
        </g>
        <path strokeWidth="2.2" d="M262 160 L 284 159" className="accent-line" />
        {/* mug */}
        <path strokeWidth="2.4" d="M362 196 L 366 254 C 368 262, 404 262, 408 254 L 412 196" />
        <ellipse strokeWidth="2.2" cx="387" cy="196" rx="25" ry="6" />
        <path strokeWidth="2.2" d="M410 210 C 432 208, 434 240, 407 242" />
        <path strokeWidth="1.6" d="M378 182 C 370 172, 386 166, 378 154 M394 180 C 388 170, 402 164, 395 152" />
        {/* sticky note */}
        <g transform="rotate(-7 66 186)">
          <path strokeWidth="2" d="M22 150 L 108 146 L 112 226 L 26 230 Z" />
          <path strokeWidth="1.4" d="M92 228 L 110 210" opacity=".6" />
        </g>
      </g>
      <g transform="rotate(-7 66 186)" className="drawing-text">
        <text x="34" y="172">TODO:</text>
        <text x="34" y="192">add caching</text>
        <text x="34" y="210">with Redis</text>
      </g>
    </svg>
  );
}

export function PlaneDrawing({ className = "" }) {
  return (
    <svg className={`drawing ${className}`} viewBox="0 0 420 260" role="img" aria-label="Line drawing of a paper plane flying along a looping dotted trail.">
      <g filter="url(#rough)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="2" strokeDasharray="2 10" d="M10 236 C 70 200, 110 236, 150 196 C 186 160, 150 118, 118 140 C 88 162, 140 190, 196 160 C 236 138, 262 118, 290 104" />
        <path strokeWidth="2.4" d="M296 102 L 404 44 L 352 150 Z" />
        <path strokeWidth="2.2" d="M404 44 L 330 124 L 336 170 L 352 150" />
        <path strokeWidth="1.4" d="M330 124 L 296 102" opacity=".7" />
        <path strokeWidth="1.6" d="M380 182 L 392 192 M396 170 L 412 172 M370 196 L 372 212" className="accent-line" />
      </g>
    </svg>
  );
}
