import React from 'react';
import { MotionMode } from '../types';
import { Sliders, Gauge, Zap, Navigation, ChevronDown, RefreshCw } from 'lucide-react';

interface ParameterControlsProps {
  mode: MotionMode;
  v0: number;
  a: number;
  x0: number;
  onChangeV0: (v: number) => void;
  onChangeA: (a: number) => void;
  onChangeX0: (x: number) => void;
  onResetDefaults: () => void;
}

export const ParameterControls: React.FC<ParameterControlsProps> = ({
  mode,
  v0,
  a,
  x0,
  onChangeV0,
  onChangeA,
  onChangeX0,
  onResetDefaults,
}) => {
  // Preset options for Velocity Dropdown ("barra desplegable")
  const velocityPresets = [
    { label: '0 m/s (En reposo)', value: 0 },
    { label: '2 m/s (Paseo lento)', value: 2 },
    { label: '5 m/s (Velocidad moderada)', value: 5 },
    { label: '10 m/s (Velocidad estándar)', value: 10 },
    { label: '15 m/s (Velocidad alta)', value: 15 },
    { label: '20 m/s (Velocidad máxima)', value: 20 },
    { label: '-5 m/s (En reversa)', value: -5 },
  ];

  // Preset options for Acceleration Dropdown ("barra desplegable")
  const accelerationPresets = [
    { label: '0.0 m/s² (Sin aceleración)', value: 0 },
    { label: '0.5 m/s² (Aceleración muy suave)', value: 0.5 },
    { label: '1.0 m/s² (Aceleración constante estándar)', value: 1 },
    { label: '2.0 m/s² (Aceleración rápida)', value: 2 },
    { label: '3.0 m/s² (Aceleración potente)', value: 3 },
    { label: '5.0 m/s² (Aceleración extrema)', value: 5 },
    { label: '-1.0 m/s² (Desaceleración / Frenado)', value: -1 },
    { label: '-2.0 m/s² (Frenado brusco)', value: -2 },
  ];

  // Preset options for Initial Position Dropdown
  const positionPresets = [
    { label: '0 m (Origen)', value: 0 },
    { label: '10 m (Adelantado 10m)', value: 10 },
    { label: '20 m (Adelantado 20m)', value: 20 },
    { label: '50 m (Centro de pista)', value: 50 },
  ];

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl mb-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <span className="font-bold text-sm text-slate-200 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" />
          Ajuste de Parámetros de Cinemática
        </span>
        <button
          onClick={onResetDefaults}
          className="text-xs text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors"
          title="Restablecer valores por defecto"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Restablecer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. VELOCITY CONTROL (DESPLEGABLE Y DESLIZADOR) */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-indigo-400" />
                Velocidad {mode === 'MRUV' ? 'Inicial (v₀)' : '(v)'}
              </label>
              <span className="font-mono text-sm font-bold text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/50">
                {v0.toFixed(1)} m/s
              </span>
            </div>

            {/* BARRA DESPLEGABLE DE VELOCIDAD */}
            <div className="relative mb-3">
              <select
                value={v0}
                onChange={(e) => onChangeV0(parseFloat(e.target.value))}
                className="w-full bg-slate-900 text-slate-200 border border-slate-700 rounded-lg py-2 px-3 pr-8 text-xs font-medium focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer"
              >
                {velocityPresets.map((preset) => (
                  <option key={preset.value} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
                {!velocityPresets.some((p) => p.value === v0) && (
                  <option value={v0}>Personalizado: {v0.toFixed(1)} m/s</option>
                )}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>

            {/* Slider fino para ajuste continuo */}
            <div className="space-y-1">
              <input
                type="range"
                min="-10"
                max="30"
                step="0.5"
                value={v0}
                onChange={(e) => onChangeV0(parseFloat(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>-10 m/s</span>
                <span>0 m/s</span>
                <span>30 m/s</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. ACCELERATION CONTROL (DESPLEGABLE Y DESLIZADOR) */}
        <div
          className={`bg-slate-950/70 border rounded-xl p-3.5 flex flex-col justify-between transition-all ${
            mode === 'MRU'
              ? 'border-slate-800 opacity-60 pointer-events-none'
              : 'border-amber-900/40'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                Aceleración (a)
              </label>
              <span className="font-mono text-sm font-bold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/50">
                {mode === 'MRU' ? '0.0' : a.toFixed(1)} m/s²
              </span>
            </div>

            {/* BARRA DESPLEGABLE DE ACELERACIÓN */}
            <div className="relative mb-3">
              <select
                disabled={mode === 'MRU'}
                value={a}
                onChange={(e) => onChangeA(parseFloat(e.target.value))}
                className="w-full bg-slate-900 text-slate-200 border border-slate-700 rounded-lg py-2 px-3 pr-8 text-xs font-medium focus:outline-none focus:border-amber-500 appearance-none cursor-pointer disabled:bg-slate-900/50 disabled:text-slate-600"
              >
                {accelerationPresets.map((preset) => (
                  <option key={preset.value} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
                {!accelerationPresets.some((p) => p.value === a) && (
                  <option value={a}>Personalizado: {a.toFixed(1)} m/s²</option>
                )}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>

            {/* Slider fino de Aceleración */}
            <div className="space-y-1">
              <input
                type="range"
                disabled={mode === 'MRU'}
                min="-5"
                max="8"
                step="0.2"
                value={a}
                onChange={(e) => onChangeA(parseFloat(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer disabled:opacity-40"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>-5 m/s²</span>
                <span>0 m/s²</span>
                <span>+8 m/s²</span>
              </div>
            </div>
          </div>
          {mode === 'MRU' && (
            <span className="text-[10px] text-amber-400/80 mt-2 italic">
              🔒 En MRU la aceleración se fija automáticamente en 0 m/s².
            </span>
          )}
        </div>

        {/* 3. INITIAL POSITION CONTROL (x₀) */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-emerald-400" />
                Posición Inicial (x₀)
              </label>
              <span className="font-mono text-sm font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/50">
                {x0.toFixed(1)} m
              </span>
            </div>

            {/* BARRA DESPLEGABLE DE POSICIÓN INICIAL */}
            <div className="relative mb-3">
              <select
                value={x0}
                onChange={(e) => onChangeX0(parseFloat(e.target.value))}
                className="w-full bg-slate-900 text-slate-200 border border-slate-700 rounded-lg py-2 px-3 pr-8 text-xs font-medium focus:outline-none focus:border-emerald-500 appearance-none cursor-pointer"
              >
                {positionPresets.map((preset) => (
                  <option key={preset.value} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
                {!positionPresets.some((p) => p.value === x0) && (
                  <option value={x0}>Personalizado: {x0.toFixed(1)} m</option>
                )}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>

            {/* Slider de Posición Inicial */}
            <div className="space-y-1">
              <input
                type="range"
                min="0"
                max="80"
                step="1"
                value={x0}
                onChange={(e) => onChangeX0(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0 m</span>
                <span>40 m</span>
                <span>80 m</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
