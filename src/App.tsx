import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { ModeSelector } from './components/ModeSelector';
import { Stopwatch } from './components/Stopwatch';
import { TrackCanvas } from './components/TrackCanvas';
import { PlaybackControls } from './components/PlaybackControls';
import { ParameterControls } from './components/ParameterControls';
import { MotionState, MotionMode, SimulationDataPoint, StrobeMarker } from './types';

export default function App() {
  // Main Simulation State
  const [state, setState] = useState<MotionState>({
    mode: 'MRU',
    isPlaying: false,
    time: 0,
    x0: 0,
    v0: 5, // 5 m/s default for MRU
    a: 0,  // 0 m/s^2 default for MRU
    playbackSpeed: 1,
    showVectors: true,
    showStrobe: true,
    showGraphs: false,
    showSpeechBubble: false,
    isDragging: false,
    maxTrackMeters: 200,
  });

  // Historical simulation points
  const [history, setHistory] = useState<SimulationDataPoint[]>([
    { t: 0, x: 0, v: 5, a: 0 },
  ]);

  // Strobe ghost markers dropped every 1.0 second
  const [strobeMarkers, setStrobeMarkers] = useState<StrobeMarker[]>([
    { t: 0, x: 0 },
  ]);

  // Animation frame reference
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const lastRecordedStrobeSecondRef = useRef<number>(0);

  // Calculate current instantaneous kinematics
  const currentV = state.v0 + state.a * state.time;
  const currentX = state.x0 + state.v0 * state.time + 0.5 * state.a * state.time * state.time;

  // Reset Simulation to Initial Conditions
  const resetSimulation = useCallback((newX0?: number, newV0?: number, newA?: number) => {
    setState((prev) => {
      const initX0 = newX0 !== undefined ? newX0 : prev.x0;
      const initV0 = newV0 !== undefined ? newV0 : prev.v0;
      const initA = newA !== undefined ? newA : prev.a;

      return {
        ...prev,
        isPlaying: false,
        time: 0,
        x0: initX0,
        v0: initV0,
        a: initA,
        showSpeechBubble: false,
        isDragging: false,
      };
    });

    setHistory((prev) => {
      const first = prev[0] || { t: 0, x: 0, v: 5, a: 0 };
      const x = newX0 !== undefined ? newX0 : first.x;
      const v = newV0 !== undefined ? newV0 : first.v;
      const a = newA !== undefined ? newA : first.a;
      return [{ t: 0, x, v, a }];
    });
    setStrobeMarkers((prev) => {
      const first = prev[0] || { t: 0, x: 0 };
      const x = newX0 !== undefined ? newX0 : first.x;
      return [{ t: 0, x }];
    });
    lastRecordedStrobeSecondRef.current = 0;
    lastTimeRef.current = null;
  }, []);

  // Mode Selection Handler (MRU vs MRUV)
  const handleSelectMode = (newMode: MotionMode) => {
    if (newMode === state.mode) return;

    if (newMode === 'MRU') {
      // MRU: Acceleration is forced to 0
      setState((prev) => ({
        ...prev,
        mode: 'MRU',
        a: 0,
        v0: prev.v0 === 0 ? 5 : prev.v0, // Default velocity if was 0
        isPlaying: false,
        time: 0,
      }));
      setHistory([{ t: 0, x: state.x0, v: state.v0 === 0 ? 5 : state.v0, a: 0 }]);
      setStrobeMarkers([{ t: 0, x: state.x0 }]);
      lastRecordedStrobeSecondRef.current = 0;
    } else {
      // MRUV: Default acceleration of 1.0 m/s^2 if previously 0
      const defaultA = state.a === 0 ? 1.0 : state.a;
      setState((prev) => ({
        ...prev,
        mode: 'MRUV',
        a: defaultA,
        isPlaying: false,
        time: 0,
      }));
      setHistory([{ t: 0, x: state.x0, v: state.v0, a: defaultA }]);
      setStrobeMarkers([{ t: 0, x: state.x0 }]);
      lastRecordedStrobeSecondRef.current = 0;
    }
  };

  // Toggle Play/Pause Handler with auto-reset if at end (200m)
  const handleTogglePlay = () => {
    setState((prev) => {
      const currentX = prev.x0 + prev.v0 * prev.time + 0.5 * prev.a * prev.time * prev.time;
      if (!prev.isPlaying && currentX >= 200) {
        // If starting play while already at or past 200m, auto-reset time to 0 first
        return {
          ...prev,
          time: 0,
          isPlaying: true,
        };
      }
      return { ...prev, isPlaying: !prev.isPlaying };
    });
  };

  // Playback Animation frame manager
  useEffect(() => {
    if (!state.isPlaying) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      return;
    }

    lastTimeRef.current = null;

    const loop = (timestamp: number) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
      }

      const deltaMs = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      // Cap delta time to max 0.05s (20fps min) to prevent huge physics jumps
      const dt = Math.min(0.05, (deltaMs / 1000) * state.playbackSpeed);

      let stopped = false;

      setState((prev) => {
        if (!prev.isPlaying) return prev;

        const newTime = prev.time + dt;
        const newX = prev.x0 + prev.v0 * newTime + 0.5 * prev.a * newTime * newTime;

        // Check if motorcyclist reached or exceeded 200m
        if (newX >= 200) {
          stopped = true;
          // Calculate exact time t at 200m
          let exactTime = newTime;
          if (Math.abs(prev.a) < 1e-6) {
            if (prev.v0 > 0) exactTime = (200 - prev.x0) / prev.v0;
          } else {
            const A = 0.5 * prev.a;
            const B = prev.v0;
            const C = prev.x0 - 200;
            const disc = B * B - 4 * A * C;
            if (disc >= 0) {
              const t1 = (-B + Math.sqrt(disc)) / (2 * A);
              const t2 = (-B - Math.sqrt(disc)) / (2 * A);
              if (t1 >= 0 && (t2 < 0 || t1 <= t2)) exactTime = t1;
              else if (t2 >= 0) exactTime = t2;
            }
          }

          return {
            ...prev,
            time: Math.max(0, exactTime),
            isPlaying: false, // MANDATORY STOP AT 200m
          };
        }

        const currentSecond = Math.floor(newTime);

        // Record strobe marker every 1.0s interval
        if (currentSecond > lastRecordedStrobeSecondRef.current && currentSecond <= 60) {
          lastRecordedStrobeSecondRef.current = currentSecond;
          setStrobeMarkers((prevStrobes) => [
            ...prevStrobes,
            {
              t: currentSecond,
              x: prev.x0 + prev.v0 * currentSecond + 0.5 * prev.a * currentSecond * currentSecond,
            },
          ]);
        }

        return {
          ...prev,
          time: newTime,
        };
      });

      if (!stopped) {
        animationFrameRef.current = requestAnimationFrame(loop);
      }
    };

    animationFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [state.isPlaying, state.playbackSpeed]);

  // Step Controls (Avanzar / Retroceder)
  const handleStepTime = (deltaSec: number) => {
    setState((prev) => {
      const newTime = Math.max(0, prev.time + deltaSec);
      const newV = prev.v0 + prev.a * newTime;
      const newX = prev.x0 + prev.v0 * newTime + 0.5 * prev.a * newTime * newTime;

      setHistory((prevHist) => [
        ...prevHist,
        { t: newTime, x: newX, v: newV, a: prev.a },
      ]);

      return {
        ...prev,
        isPlaying: false,
        time: newTime,
      };
    });
  };

  // Dragging Motorcyclist Manual Position Update
  const handleUpdatePosition = (newX: number) => {
    setState((prev) => ({
      ...prev,
      x0: newX,
      time: 0,
    }));
    setHistory([{ t: 0, x: newX, v: state.v0, a: state.a }]);
    setStrobeMarkers([{ t: 0, x: newX }]);
    lastRecordedStrobeSecondRef.current = 0;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header Bar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 flex flex-col">
        {/* Central Mode Selector Tabs (MRU y MRUV) */}
        <ModeSelector
          activeMode={state.mode}
          onSelectMode={handleSelectMode}
        />

        {/* Stopwatch & Telemetry Display (Cronómetro en pantalla todo el tiempo) */}
        <Stopwatch
          time={state.time}
          x={currentX}
          v={currentV}
          a={state.a}
        />

        {/* Straight Track Canvas (Línea recta graduada en metros + Motociclista) */}
        <TrackCanvas
          state={state}
          onUpdatePosition={handleUpdatePosition}
          onToggleSpeechBubble={(show) =>
            setState((prev) => ({
              ...prev,
              showSpeechBubble: show !== undefined ? show : !prev.showSpeechBubble,
            }))
          }
          onToggleDrag={(dragging) =>
            setState((prev) => ({
              ...prev,
              isDragging: dragging !== undefined ? dragging : !prev.isDragging,
            }))
          }
          strobeMarkers={strobeMarkers}
        />

        {/* Playback Controller (Play, Stop, Retroceder, Avanzar) */}
        <PlaybackControls
          isPlaying={state.isPlaying}
          onPlayPause={handleTogglePlay}
          onReset={() => resetSimulation()}
          onStepBack={() => handleStepTime(-0.1)}
          onStepForward={() => handleStepTime(0.1)}
          playbackSpeed={state.playbackSpeed}
          onChangeSpeed={(speed) =>
            setState((prev) => ({ ...prev, playbackSpeed: speed }))
          }
          showVectors={state.showVectors}
          onToggleVectors={() =>
            setState((prev) => ({ ...prev, showVectors: !prev.showVectors }))
          }
          showStrobe={state.showStrobe}
          onToggleStrobe={() =>
            setState((prev) => ({ ...prev, showStrobe: !prev.showStrobe }))
          }
        />

        {/* Parameter Adjusters (Barras Desplegables y Deslizadores de Velocidad y Aceleración) */}
        <ParameterControls
          mode={state.mode}
          v0={state.v0}
          a={state.a}
          x0={state.x0}
          onChangeV0={(newV) => {
            setState((prev) => ({ ...prev, v0: newV }));
            if (!state.isPlaying) resetSimulation(state.x0, newV, state.a);
          }}
          onChangeA={(newA) => {
            setState((prev) => ({ ...prev, a: newA }));
            if (!state.isPlaying) resetSimulation(state.x0, state.v0, newA);
          }}
          onChangeX0={(newX) => {
            setState((prev) => ({ ...prev, x0: newX }));
            if (!state.isPlaying) resetSimulation(newX, state.v0, state.a);
          }}
          onResetDefaults={() => {
            const defaultV = 5;
            const defaultA = state.mode === 'MRUV' ? 1.0 : 0;
            resetSimulation(0, defaultV, defaultA);
          }}
        />
      </main>

      {/* Minimal Footer */}
      <footer className="w-full bg-slate-950 border-t border-slate-900 py-3 text-center text-xs text-slate-500">
        Simulador de Física Educativa — Cinemática Lineal (MRU & MRUV)
      </footer>
    </div>
  );
}
