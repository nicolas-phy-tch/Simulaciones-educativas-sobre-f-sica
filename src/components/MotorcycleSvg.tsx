import React from 'react';

interface MotorcycleSvgProps {
  isMoving: boolean;
  velocity: number;
  acceleration: number;
  showVectors: boolean;
  isDragging?: boolean;
}

export const MotorcycleSvg: React.FC<MotorcycleSvgProps> = ({
  isMoving,
  velocity,
  acceleration,
  showVectors,
  isDragging = false,
}) => {
  // Determine direction based on velocity
  const isFacingLeft = velocity < 0;
  const wheelRotationSpeed = isMoving ? Math.min(Math.max(Math.abs(velocity) * 0.3, 0.5), 3) : 0;

  return (
    <div className="relative flex flex-col items-center select-none pointer-events-none">
      {/* Vector Arrows Above Motorcycle */}
      {showVectors && (
        <div className="absolute -top-14 flex flex-col items-center gap-1 z-20 transition-all duration-200">
          {/* Velocity Vector Arrow */}
          {Math.abs(velocity) > 0.01 && (
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-700 shadow-sm">
              <span>v⃗ = {velocity.toFixed(1)} m/s</span>
              <svg
                className={`w-4 h-4 transition-transform ${velocity < 0 ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          )}

          {/* Acceleration Vector Arrow */}
          {Math.abs(acceleration) > 0.01 && (
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/80 px-2 py-0.5 rounded-full border border-amber-300 dark:border-amber-700 shadow-sm">
              <span>a⃗ = {acceleration.toFixed(1)} m/s²</span>
              <svg
                className={`w-4 h-4 transition-transform ${acceleration < 0 ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Dragging state halo */}
      {isDragging && (
        <div className="absolute -inset-2 bg-indigo-500/20 rounded-full animate-ping border-2 border-indigo-500 pointer-events-none"></div>
      )}

      {/* Motorcycle SVG Graphic */}
      <div className={`transition-transform duration-200 ${isFacingLeft ? 'scale-x-[-1]' : ''}`}>
        <svg
          width="90"
          height="60"
          viewBox="0 0 120 80"
          className="drop-shadow-md overflow-visible"
        >
          {/* Exhaust particles when moving */}
          {isMoving && Math.abs(velocity) > 0.5 && (
            <g className="animate-pulse opacity-70">
              <circle cx="15" cy="55" r="3" fill="#94a3b8" className="animate-ping" />
              <circle cx="5" cy="53" r="4" fill="#cbd5e1" />
              <circle cx="-5" cy="50" r="5" fill="#e2e8f0" />
            </g>
          )}

          {/* Motorcycle Body Frame */}
          {/* Rear Wheel */}
          <g className="origin-[25px_55px]" style={{ animation: isMoving ? `spin ${1 / wheelRotationSpeed}s linear infinite` : 'none' }}>
            <circle cx="25" cy="55" r="18" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
            <circle cx="25" cy="55" r="10" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <line x1="25" y1="37" x2="25" y2="73" stroke="#475569" strokeWidth="2" />
            <line x1="7" y1="55" x2="43" y2="55" stroke="#475569" strokeWidth="2" />
            <line x1="12" y1="42" x2="38" y2="68" stroke="#475569" strokeWidth="1.5" />
            <line x1="12" y1="68" x2="38" y2="42" stroke="#475569" strokeWidth="1.5" />
          </g>

          {/* Front Wheel */}
          <g className="origin-[95px_55px]" style={{ animation: isMoving ? `spin ${1 / wheelRotationSpeed}s linear infinite` : 'none' }}>
            <circle cx="95" cy="55" r="18" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
            <circle cx="95" cy="55" r="10" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <line x1="95" y1="37" x2="95" y2="73" stroke="#475569" strokeWidth="2" />
            <line x1="77" y1="55" x2="113" y2="55" stroke="#475569" strokeWidth="2" />
            <line x1="82" y1="42" x2="108" y2="68" stroke="#475569" strokeWidth="1.5" />
            <line x1="82" y1="68" x2="108" y2="42" stroke="#475569" strokeWidth="1.5" />
          </g>

          {/* Main Chassis & Exhaust Pipe */}
          <path d="M 25 55 L 50 55 L 75 35 L 95 55" stroke="#334155" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M 20 58 L 55 58" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" /> {/* Exhaust */}

          {/* Engine Block */}
          <rect x="42" y="42" width="22" height="15" rx="3" fill="#475569" />
          <line x1="45" y1="46" x2="61" y2="46" stroke="#94a3b8" strokeWidth="2" />
          <line x1="45" y1="51" x2="61" y2="51" stroke="#94a3b8" strokeWidth="2" />

          {/* Fuel Tank (Red/Blue sporty body) */}
          <path d="M 45 35 Q 60 25 78 35 Q 70 45 45 42 Z" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1.5" />
          <path d="M 50 32 Q 62 26 72 32" stroke="#60a5fa" strokeWidth="2" fill="none" />

          {/* Seat */}
          <path d="M 30 35 Q 40 37 48 35 L 45 42 L 28 40 Z" fill="#0f172a" />

          {/* Handlebars & Front Fork */}
          <path d="M 72 37 L 88 18" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <path d="M 85 18 L 80 18" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" /> {/* Handle grip */}
          <circle cx="90" cy="22" r="4" fill="#fbbf24" /> {/* Headlight */}

          {/* Rider / Motociclista */}
          {/* Torso & Jacket */}
          <path d="M 38 33 Q 48 20 62 25 L 78 22" stroke="#1e1b4b" strokeWidth="12" strokeLinecap="round" fill="none" />
          <path d="M 38 33 Q 48 20 62 25 L 78 22" stroke="#4f46e5" strokeWidth="8" strokeLinecap="round" fill="none" />

          {/* Arms to handlebar */}
          <path d="M 58 23 L 78 20" stroke="#312e81" strokeWidth="5" strokeLinecap="round" />

          {/* Legs */}
          <path d="M 40 34 L 52 46 L 58 52" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Helmet */}
          <circle cx="50" cy="12" r="11" fill="#dc2626" /> {/* Red Helmet */}
          <path d="M 50 6 A 11 11 0 0 1 61 12 L 53 14 Z" fill="#0f172a" /> {/* Visor */}
          <path d="M 43 10 Q 50 8 57 10" stroke="#f87171" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
