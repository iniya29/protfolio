import { ProjectItem } from '../data/portfolioData';

export function ProjectArtwork({ id }: { id: ProjectItem['id'] }) {
  if (id === 'pathpilot') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#0B101D] border-b border-slate-800/80 p-5 flex flex-col justify-between">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 85% 15%, rgba(59, 130, 246, 0.22), transparent 58%)',
          }}
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>PathPilot · Career Roadmap</span>
          <span className="text-blue-300">Skill Gap View</span>
        </div>

        {/* Clean SVG Career Roadmap Schematic */}
        <svg viewBox="0 0 320 96" className="relative w-full h-24" fill="none">
          <path
            d="M 24 68 C 72 68, 86 28, 136 28 C 186 28, 198 62, 248 62 L 296 32"
            stroke="url(#ppGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="ppGrad" x1="24" y1="68" x2="296" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#C4B5FD" />
            </linearGradient>
          </defs>
          <rect x="14" y="56" width="54" height="22" rx="6" fill="#131C31" stroke="#3B82F6" strokeOpacity="0.45" />
          <text x="41" y="71" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="Manrope, sans-serif">
            Skills
          </text>

          <rect x="108" y="16" width="64" height="22" rx="6" fill="#131C31" stroke="#8B5CF6" strokeOpacity="0.45" />
          <text x="140" y="31" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="Manrope, sans-serif">
            Roadmap
          </text>

          <rect x="214" y="50" width="58" height="22" rx="6" fill="#131C31" stroke="#60A5FA" strokeOpacity="0.4" />
          <text x="243" y="65" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="Manrope, sans-serif">
            Tasks
          </text>

          <circle cx="296" cy="32" r="6" fill="#C4B5FD" />
          <circle cx="296" cy="32" r="11" stroke="#C4B5FD" strokeOpacity="0.3" strokeWidth="1.5" />
        </svg>

        <div className="relative flex items-center justify-between text-[11px] text-slate-400">
          <span>Analysis · Tracking · Opportunities</span>
          <span className="font-mono text-slate-500">01</span>
        </div>
      </div>
    );
  }

  if (id === 'medbot') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#0B101D] border-b border-slate-800/80 p-5 flex flex-col justify-between">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.24), transparent 58%)',
          }}
        />
        <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>MEDBOT · Smart Dispenser</span>
          <span className="text-violet-300">ESP32 + OpenCV</span>
        </div>

        {/* Smart Dispenser & Schedule Architecture SVG */}
        <svg viewBox="0 0 320 96" className="relative w-full h-24" fill="none">
          <rect x="20" y="16" width="96" height="64" rx="10" fill="#121A2D" stroke="#6366F1" strokeOpacity="0.45" />
          <rect x="32" y="28" width="20" height="16" rx="4" fill="#1E293B" stroke="#60A5FA" strokeOpacity="0.5" />
          <rect x="58" y="28" width="20" height="16" rx="4" fill="#1E293B" stroke="#8B5CF6" strokeOpacity="0.5" />
          <rect x="84" y="28" width="20" height="16" rx="4" fill="#1E293B" stroke="#C4B5FD" strokeOpacity="0.5" />
          <line x1="32" y1="60" x2="104" y2="60" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="68" x2="78" y2="68" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />

          <path d="M124 48 H172" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="3 3" />

          <rect x="180" y="18" width="120" height="60" rx="10" fill="#121A2D" stroke="#94A3B8" strokeOpacity="0.22" />
          <text x="194" y="38" fill="#CBD5E1" fontSize="9.5" fontFamily="Manrope, sans-serif" fontWeight="600">
            Flask · SQLite
          </text>
          <text x="194" y="53" fill="#94A3B8" fontSize="8.5" fontFamily="Manrope, sans-serif">
            Schedule &amp; Reminders
          </text>
          <text x="194" y="67" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Vision Verification
          </text>
        </svg>

        <div className="relative flex items-center justify-between text-[11px] text-slate-400">
          <span>Dispensing · Patient Assistance</span>
          <span className="font-mono text-slate-500">02</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#0B101D] border-b border-slate-800/80 p-5 flex flex-col justify-between">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(96, 165, 250, 0.2), transparent 60%)',
        }}
      />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>CampusDesk · Records UI</span>
        <span className="text-blue-300">Academic Portal</span>
      </div>

      {/* Tabular Record System SVG */}
      <svg viewBox="0 0 320 96" className="relative w-full h-24" fill="none">
        <rect x="18" y="12" width="284" height="72" rx="10" fill="#121A2D" stroke="#94A3B8" strokeOpacity="0.2" />
        <rect x="30" y="22" width="120" height="12" rx="4" fill="#1E293B" />
        <rect x="242" y="22" width="48" height="12" rx="4" fill="#2563EB" fillOpacity="0.35" stroke="#60A5FA" strokeOpacity="0.45" />

        <line x1="30" y1="44" x2="290" y2="44" stroke="#1E293B" strokeWidth="1" />
        <rect x="30" y="51" width="64" height="7" rx="3" fill="#475569" />
        <rect x="112" y="51" width="84" height="7" rx="3" fill="#334155" />
        <rect x="242" y="51" width="44" height="7" rx="3" fill="#8B5CF6" fillOpacity="0.45" />

        <line x1="30" y1="65" x2="290" y2="65" stroke="#1E293B" strokeWidth="1" />
        <rect x="30" y="71" width="54" height="7" rx="3" fill="#475569" />
        <rect x="112" y="71" width="96" height="7" rx="3" fill="#334155" />
        <rect x="242" y="71" width="44" height="7" rx="3" fill="#3B82F6" fillOpacity="0.45" />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] text-slate-400">
        <span>Search · Update · Academic Data</span>
        <span className="font-mono text-slate-500">03</span>
      </div>
    </div>
  );
}
