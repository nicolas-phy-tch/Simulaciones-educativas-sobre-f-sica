import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-slate-900/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-40 px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Title and Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-amber-500 flex items-center justify-center shadow-lg shadow-indigo-950/50 text-white font-black text-xl">
            🏍️
          </div>

          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-slate-100 flex items-center gap-2 leading-tight">
              <span>Simulación de Cinemática Lineal</span>
              <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-700/50">
                Física Educativa
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">
              Movimiento Rectilíneo Uniforme (MRU) y Uniformemente Variado (MRUV)
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
