import { useState, MouseEvent } from 'react';

export function HeroVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[360px] lg:min-h-[460px] rounded-2xl glass-panel overflow-hidden flex items-center justify-center p-6 sm:p-8 select-none"
      aria-label="Abstract geometric technology visualization"
    >
      {/* Ambient radial depth inside frame */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(59, 130, 246, 0.22), transparent 55%), radial-gradient(circle at 72% 74%, rgba(139, 92, 246, 0.20), transparent 55%)',
        }}
      />

      {/* Subtle architectural coordinate grid */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.16]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path
              d="M 36 0 L 0 0 0 36"
              fill="none"
              stroke="rgba(148, 163, 184, 0.35)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      {/* Interactive Orbital & Neural Lattice */}
      <div
        className="relative w-full max-w-[360px] aspect-square flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full drop-shadow-[0_0_28px_rgba(59,130,246,0.22)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ringBlueViolet" x1="40" y1="40" x2="360" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="coreFacet" x1="140" y1="120" x2="260" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="nodeGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#C4B5FD" />
            </linearGradient>
          </defs>

          {/* Outer precision rings */}
          <circle
            cx="200"
            cy="200"
            r="164"
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="200"
            cy="200"
            r="134"
            stroke="url(#ringBlueViolet)"
            strokeWidth="1.25"
            strokeOpacity="0.65"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="156"
            ry="66"
            transform="rotate(-28 200 200)"
            stroke="rgba(147, 197, 253, 0.35)"
            strokeWidth="1"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="156"
            ry="66"
            transform="rotate(32 200 200)"
            stroke="rgba(196, 181, 253, 0.28)"
            strokeWidth="1"
          />

          {/* Neural / Security Lattice Edges */}
          <path
            d="M200 66 L316 133 L316 267 L200 334 L84 267 L84 133 Z"
            stroke="rgba(148, 163, 184, 0.22)"
            strokeWidth="1"
          />
          <path
            d="M200 66 L200 334 M84 133 L316 267 M316 133 L84 267"
            stroke="rgba(96, 165, 250, 0.2)"
            strokeWidth="1"
          />

          {/* Central Polyhedral Prism */}
          <polygon
            points="200,112 276,156 276,244 200,288 124,244 124,156"
            fill="url(#coreFacet)"
            stroke="url(#ringBlueViolet)"
            strokeWidth="1.5"
          />
          <polygon
            points="200,112 276,156 200,200 124,156"
            fill="rgba(96, 165, 250, 0.14)"
            stroke="rgba(147, 197, 253, 0.45)"
            strokeWidth="1"
          />
          <polygon
            points="200,200 276,156 276,244 200,288"
            fill="rgba(139, 92, 246, 0.14)"
            stroke="rgba(196, 181, 253, 0.35)"
            strokeWidth="1"
          />

          {/* Inner Core Monogram */}
          <circle
            cx="200"
            cy="200"
            r="34"
            fill="rgba(8, 11, 18, 0.85)"
            stroke="url(#ringBlueViolet)"
            strokeWidth="1.5"
          />
          <text
            x="200"
            y="206"
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="18"
            fontWeight="700"
            letterSpacing="2"
          >
            IN
          </text>

          {/* Constellation Nodes */}
          <circle cx="200" cy="66" r="5" fill="url(#nodeGlow)" />
          <circle cx="316" cy="133" r="4.5" fill="#93C5FD" />
          <circle cx="316" cy="267" r="4.5" fill="#C4B5FD" />
          <circle cx="200" cy="334" r="5" fill="url(#nodeGlow)" />
          <circle cx="84" cy="267" r="4.5" fill="#93C5FD" />
          <circle cx="84" cy="133" r="4.5" fill="#C4B5FD" />
        </svg>
      </div>

      {/* Subtle architectural footer caption inside visual frame */}
      <div className="absolute bottom-5 inset-x-6 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3">
        <span>Artificial Intelligence · Cyber Security</span>
        <span className="font-mono tabular-nums text-slate-400">Salem, IN</span>
      </div>
    </div>
  );
}
