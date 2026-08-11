import React from 'react';
import { Timer, Navigation, Gauge, Zap } from 'lucide-react';

interface StopwatchProps {
  time: number;
  x: number;
  v: number;
  a: number;
}

export const Stopwatch: React.FC<StopwatchProps> = ({ time, x, v, a }) => {
  // Format seconds into digital readout "00:00.00"
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  const hundredths = Math.floor((time % 1) * 100);

  const formattedMin = String(minutes).padStart(2, '0');
  const formattedSec = String(seconds).padStart(2, '0');
  const formattedHundredths = String(hundredths).padStart(2, '0');

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur-md mb-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        {/* Prominent Stopwatch Display */}
        <div className="md:col-span-1 bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col items-center justify-center shadow-inner relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500" />
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-1">
            <Timer className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>CRONÓMETRO DE SIMULACIÓN</span>
          </div>
          <div className="font-mono text-2xl lg:text-3xl font-extrabold text-cyan-300 tracking-wider">
            <span>{formattedMin}:{formattedSec}</span>
            <span className="text-cyan-500 text-lg">.{formattedHundredths}</span>
            <span className="text-xs ml-1 text-slate-400 font-sans">s</span>
          </div>
        </div>

        {/* Real-Time Kinematic Telemetry Metrics */}
        <div className="md:col-span-3 grid grid-cols-3 gap-3">
          {/* Position (x) */}
          <div className="bg-slate-950/80 border border-emerald-900/40 rounded-xl p-3 flex flex-col justify-center">
            <span className="text-[11px] font-medium text-emerald-400/90 flex items-center gap-1 mb-0.5">
              <Navigation className="w-3.5 h-3.5" />
              Posición (x)
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-xl lg:text-2xl font-bold text-emerald-300">
                {x.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400 font-mono">m</span>
            </div>
          </div>

          {/* Velocity (v) */}
          <div className="bg-slate-950/80 border border-indigo-900/40 rounded-xl p-3 flex flex-col justify-center">
            <span className="text-[11px] font-medium text-indigo-400/90 flex items-center gap-1 mb-0.5">
              <Gauge className="w-3.5 h-3.5" />
              Velocidad (v)
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-xl lg:text-2xl font-bold text-indigo-300">
                {v.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400 font-mono">m/s</span>
            </div>
          </div>

          {/* Acceleration (a) */}
          <div className="bg-slate-950/80 border border-amber-900/40 rounded-xl p-3 flex flex-col justify-center">
            <span className="text-[11px] font-medium text-amber-400/90 flex items-center gap-1 mb-0.5">
              <Zap className="w-3.5 h-3.5" />
              Aceleración (a)
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-xl lg:text-2xl font-bold text-amber-300">
                {a.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400 font-mono">m/s²</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
