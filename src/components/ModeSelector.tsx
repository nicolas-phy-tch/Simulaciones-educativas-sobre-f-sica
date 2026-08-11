import React from 'react';
import { MotionMode } from '../types';
import { Gauge, Zap } from 'lucide-react';

interface ModeSelectorProps {
  activeMode: MotionMode;
  onSelectMode: (mode: MotionMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ activeMode, onSelectMode }) => {
  return (
    <div className="flex flex-col items-center w-full my-3">
      {/* Central 2 Buttons for MRU and MRUV */}
      <div className="inline-flex p-1.5 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl gap-2 max-w-md w-full justify-center">
        {/* MRU Button */}
        <button
          onClick={() => onSelectMode('MRU')}
          className={`flex-1 py-3 px-5 rounded-xl font-bold text-sm md:text-base transition-all duration-200 flex items-center justify-center gap-2.5 ${
            activeMode === 'MRU'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/50 scale-[1.02] border border-emerald-400/30'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'
          }`}
        >
          <Gauge className={`w-5 h-5 ${activeMode === 'MRU' ? 'text-white' : 'text-emerald-400'}`} />
          <div className="flex flex-col items-start leading-tight text-left">
            <span>MRU</span>
            <span className="text-[10px] font-normal opacity-80">Velocidad Constante</span>
          </div>
        </button>

        {/* MRUV Button */}
        <button
          onClick={() => onSelectMode('MRUV')}
          className={`flex-1 py-3 px-5 rounded-xl font-bold text-sm md:text-base transition-all duration-200 flex items-center justify-center gap-2.5 ${
            activeMode === 'MRUV'
              ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg shadow-amber-950/50 scale-[1.02] border border-amber-400/30'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'
          }`}
        >
          <Zap className={`w-5 h-5 ${activeMode === 'MRUV' ? 'text-white' : 'text-amber-400'}`} />
          <div className="flex flex-col items-start leading-tight text-left">
            <span>MRUV</span>
            <span className="text-[10px] font-normal opacity-80">Aceleración Constante</span>
          </div>
        </button>
      </div>
    </div>
  );
};
