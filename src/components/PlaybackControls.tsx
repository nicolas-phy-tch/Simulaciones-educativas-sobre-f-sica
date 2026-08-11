import React from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Eye, Layers } from 'lucide-react';

interface PlaybackControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  playbackSpeed: number;
  onChangeSpeed: (speed: number) => void;
  showVectors: boolean;
  onToggleVectors: () => void;
  showStrobe: boolean;
  onToggleStrobe: () => void;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  onPlayPause,
  onReset,
  onStepBack,
  onStepForward,
  playbackSpeed,
  onChangeSpeed,
  showVectors,
  onToggleVectors,
  showStrobe,
  onToggleStrobe,
}) => {
  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl mb-4">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Main Playback Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Step Back Button (-0.1s) */}
          <button
            onClick={onStepBack}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-slate-950 text-slate-200 border border-slate-700 transition-all flex items-center justify-center shadow-md active:scale-95"
            title="Retroceder 0.1s"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          {/* Play / Pause Main Button */}
          <button
            onClick={onPlayPause}
            className={`py-3 px-6 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-lg active:scale-95 ${
              isPlaying
                ? 'bg-amber-600 hover:bg-amber-500 text-slate-950 shadow-amber-950/50'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-950/50'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5 fill-current" />
                <span>Pausar</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>Reproducir</span>
              </>
            )}
          </button>

          {/* Step Forward Button (+0.1s) */}
          <button
            onClick={onStepForward}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-slate-950 text-slate-200 border border-slate-700 transition-all flex items-center justify-center shadow-md active:scale-95"
            title="Avanzar 0.1s"
          >
            <SkipForward className="w-5 h-5" />
          </button>

          {/* Stop / Reset Button */}
          <button
            onClick={onReset}
            className="p-3 rounded-xl bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 transition-all flex items-center justify-center shadow-md active:scale-95 ml-1"
            title="Reiniciar a t = 0s"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Speed Selector (0.25x, 0.5x, 1x, 2x) */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <span className="px-2.5 text-slate-400 font-medium">Velocidad:</span>
          {[0.25, 0.5, 1, 2].map((s) => (
            <button
              key={s}
              onClick={() => onChangeSpeed(s)}
              className={`px-2.5 py-1 rounded-lg font-mono font-bold transition-all ${
                playbackSpeed === s
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>

        {/* Visual Toggles (Vectors, Strobe) */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Vectors Toggle */}
          <button
            onClick={onToggleVectors}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 ${
              showVectors
                ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Mostrar u ocultar vectores de velocidad (v) y aceleración (a)"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Vectores (v⃗, a⃗)</span>
          </button>

          {/* Strobe Ghost Trail Toggle */}
          <button
            onClick={onToggleStrobe}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 ${
              showStrobe
                ? 'bg-indigo-950/80 border-indigo-500/60 text-indigo-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Mostrar marcas estroboscópicas cada 1 segundo"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Rastro (1s)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
