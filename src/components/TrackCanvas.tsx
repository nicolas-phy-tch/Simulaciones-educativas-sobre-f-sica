import React, { useState, useRef, useEffect } from 'react';
import { MotorcycleSvg } from './MotorcycleSvg';
import { MotionState, StrobeMarker } from '../types';
import { MoveHorizontal, Check, ZoomIn, ZoomOut, Eye, Sparkles } from 'lucide-react';

interface TrackCanvasProps {
  state: MotionState;
  onUpdatePosition: (newX: number) => void;
  onToggleSpeechBubble: (show?: boolean) => void;
  onToggleDrag: (dragging?: boolean) => void;
  strobeMarkers: StrobeMarker[];
}

export const TrackCanvas: React.FC<TrackCanvasProps> = ({
  state,
  onUpdatePosition,
  onToggleSpeechBubble,
  onToggleDrag,
  strobeMarkers,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Viewport tracking logic
  const [zoomLevel, setZoomLevel] = useState<number>(12); // pixels per meter
  const [cameraOffsetMeters, setCameraOffsetMeters] = useState<number>(0);
  const [autoFollow, setAutoFollow] = useState<boolean>(true);
  
  // Double click / tap detection state
  const lastTapTimeRef = useRef<number>(0);

  // Calculate current kinematic values
  const currentV = state.v0 + state.a * state.time;
  const currentX = state.x0 + state.v0 * state.time + 0.5 * state.a * state.time * state.time;

  // Fixed 200 meters of track pre-generated
  const totalTrackMeters = 200;
  // Start offset in pixels so 0m is not clipped on the left edge
  const startOffsetPx = 80;
  const pixelWidth = totalTrackMeters * zoomLevel + startOffsetPx + 100;

  // Auto follow motorcycle with camera when playing
  useEffect(() => {
    if (autoFollow && containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      const visibleMeters = containerWidth / zoomLevel;
      // Keep motorcyclist nicely framed (starting camera at 0 when x is near origin)
      const targetCameraX = Math.max(0, currentX - visibleMeters * 0.35);
      setCameraOffsetMeters((prev) => (Math.abs(prev - targetCameraX) > 0.001 ? targetCameraX : prev));
    }
  }, [currentX, autoFollow, zoomLevel]);

  // Handle Dragging along track
  const handleDragMove = (clientX: number) => {
    if (!trackRef.current || !state.isDragging) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickXInPixels = clientX - rect.left - startOffsetPx;
    const newXMeters = Math.max(0, Math.min(totalTrackMeters, clickXInPixels / zoomLevel));
    onUpdatePosition(Math.round(newXMeters * 10) / 10);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (state.isDragging) {
      handleDragMove(e.clientX);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (state.isDragging && e.buttons === 1) {
      handleDragMove(e.clientX);
    }
  };

  // Click on Motorcyclist
  const handleMotorcycleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300; // ms

    if (now - lastTapTimeRef.current < DOUBLE_TAP_DELAY) {
      // Double click detected!
      onToggleDrag(!state.isDragging);
      if (!state.isDragging) {
        onToggleSpeechBubble(false);
      }
    } else {
      // Single click detected!
      if (!state.isPlaying) {
        onToggleSpeechBubble(!state.showSpeechBubble);
      }
    }
    lastTapTimeRef.current = now;
  };

  // Convert meters to pixel position including start margin offset
  const meterToPx = (m: number) => m * zoomLevel + startOffsetPx;

  return (
    <div className="relative w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col my-4">
      {/* Top Banner Control Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 text-xs text-slate-300 gap-2 z-10">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-slate-200 flex items-center gap-1.5">
            <MoveHorizontal className="w-4 h-4 text-indigo-400" />
            Línea de Movimiento (Pista Completa 200 Metros)
          </span>
          <span className="px-2 py-0.5 rounded-md bg-indigo-950/60 text-indigo-300 border border-indigo-800/50 font-mono">
            Escala: 1m = {zoomLevel}px
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Camera Controls */}
          <button
            onClick={() => setAutoFollow(!autoFollow)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all flex items-center gap-1 ${
              autoFollow
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
            title="Seguir al motociclista automáticamente con la cámara"
          >
            <Eye className="w-3.5 h-3.5" />
            {autoFollow ? 'Cámara: Auto-seguir' : 'Cámara: Libre'}
          </button>

          {/* Zoom Buttons */}
          <div className="flex items-center rounded-lg bg-slate-800 p-0.5 border border-slate-700">
            <button
              onClick={() => setZoomLevel((z) => Math.max(6, z - 2))}
              className="p-1 text-slate-300 hover:text-white rounded"
              title="Alejar zoom"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[10px] font-mono text-slate-400">{zoomLevel}x</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(24, z + 2))}
              className="p-1 text-slate-300 hover:text-white rounded"
              title="Acercar zoom"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Helper Banner Notice for Drag Mode */}
      {state.isDragging && (
        <div className="bg-amber-500/20 border-b border-amber-500/40 text-amber-200 text-xs px-4 py-2 flex items-center justify-between animate-pulse z-10">
          <span className="flex items-center gap-1.5 font-medium">
            <Sparkles className="w-4 h-4 text-amber-400" />
            ¡Modo Ubicación Manual Activado! Haz clic o arrastra a cualquier punto de la recta para posicionar la moto.
          </span>
          <button
            onClick={() => onToggleDrag(false)}
            className="px-2 py-0.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded flex items-center gap-1"
          >
            <Check className="w-3.5 h-3.5" /> Confirmar
          </button>
        </div>
      )}

      {/* Main Scrollable Track Area */}
      <div
        ref={containerRef}
        className="relative w-full h-72 md:h-80 overflow-x-auto overflow-y-hidden cursor-crosshair select-none scrollbar-thin scrollbar-thumb-slate-700 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
      >
        {/* Track Content with fixed 200m pre-generated width and no transition during playback */}
        <div
          ref={trackRef}
          className={`relative h-full ${state.isPlaying ? 'transition-none' : 'transition-transform duration-100'}`}
          style={{
            width: `${pixelWidth}px`,
            transform: `translateX(${-cameraOffsetMeters * zoomLevel}px)`,
            willChange: 'transform',
          }}
        >
          {/* Background Scenery / Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

          {/* Road Surface (Asfalto de la pista) */}
          <div className="absolute top-36 left-0 right-0 h-20 bg-slate-800 border-y-2 border-slate-700">
            {/* Center Dashed Lane Lines */}
            <div className="absolute top-10 left-0 right-0 h-0.5 border-b-2 border-dashed border-slate-600 opacity-60" />
          </div>

          {/* GRADUATED STRAIGHT LINE (Recta Graduada en Metros - Pre-generada a 200m) */}
          <div className="absolute top-56 left-0 right-0 h-10 border-t-2 border-indigo-400/80 bg-slate-950/60">
            {/* Render Metric Ticks every 1m, 5m, 10m up to 200m */}
            {Array.from({ length: totalTrackMeters + 1 }).map((_, m) => {
              const is10m = m % 10 === 0;
              const is5m = m % 5 === 0;
              const leftPx = meterToPx(m);

              return (
                <div
                  key={m}
                  className="absolute top-0 flex flex-col items-center transform -translate-x-1/2"
                  style={{ left: `${leftPx}px` }}
                >
                  {/* Tick Mark Line */}
                  <div
                    className={`w-0.5 ${
                      is10m
                        ? 'h-4 bg-indigo-400 font-bold'
                        : is5m
                        ? 'h-3 bg-slate-400'
                        : 'h-1.5 bg-slate-600'
                    }`}
                  />

                  {/* Meter Label for 5m and 10m */}
                  {is10m && (
                    <span className="mt-1 text-[11px] font-mono font-bold text-indigo-300">
                      {m} m
                    </span>
                  )}
                  {!is10m && is5m && (
                    <span className="mt-1 text-[9px] font-mono text-slate-400">
                      {m}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Strobe / Ghost Markers (Marcas Estroboscópicas cada 1s) */}
          {state.showStrobe &&
            strobeMarkers.map((marker, index) => (
              <div
                key={index}
                className="absolute top-32 flex flex-col items-center transform -translate-x-1/2 pointer-events-none z-10"
                style={{ left: `${meterToPx(marker.x)}px` }}
              >
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-400/60 flex items-center justify-center text-[10px] font-bold text-indigo-300 shadow-sm backdrop-blur-xs">
                  {marker.t}s
                </div>
                <div className="w-0.5 h-16 border-l border-dashed border-indigo-400/40" />
                <span className="text-[9px] font-mono text-indigo-300/80 bg-slate-900/80 px-1 rounded">
                  {marker.x.toFixed(1)}m
                </span>
              </div>
            ))}

          {/* MOTORCYCLIST (PERSONA EN MOTOCICLETA) */}
          <div
            className={`absolute top-24 z-30 ${
              state.isPlaying ? 'transition-none' : 'transition-transform duration-150'
            } cursor-pointer`}
            style={{
              left: '0px',
              transform: `translate3d(${meterToPx(currentX)}px, 0, 0) translateX(-50%)`,
              willChange: 'transform',
            }}
            onClick={handleMotorcycleClick}
          >
            {/* Motorcycle SVG */}
            <MotorcycleSvg
              isMoving={state.isPlaying}
              velocity={currentV}
              acceleration={state.a}
              showVectors={state.showVectors}
              isDragging={state.isDragging}
            />

            {/* Position & Time Pin Drop Below Wheel */}
            <div className="flex flex-col items-center mt-1 gap-1">
              <div className="w-3 h-3 bg-indigo-500 rounded-full border-2 border-white shadow-md animate-bounce" />
              <div className="px-2 py-0.5 rounded bg-slate-950/90 border border-indigo-500/60 text-[11px] font-mono font-bold text-indigo-300 shadow">
                {currentX.toFixed(1)} m
              </div>
              <div className="px-2 py-0.5 rounded bg-slate-950/90 border border-cyan-500/60 text-[11px] font-mono font-bold text-cyan-300 shadow">
                {state.time.toFixed(1)} s
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hint Footer */}
      <div className="px-4 py-2 bg-slate-950/90 border-t border-slate-800/80 text-[11px] text-slate-400 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400" /> Doble Clic: Mover moto libremente 📍
          </span>
        </div>
        <div className="text-slate-500 font-mono">
          Origen (0 m) con margen a la izquierda — Pista completa de 200 m
        </div>
      </div>
    </div>
  );
};

