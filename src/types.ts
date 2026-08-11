export type MotionMode = 'MRU' | 'MRUV';

export interface MotionState {
  mode: MotionMode;
  isPlaying: boolean;
  time: number; // in seconds
  x0: number; // initial position in meters
  v0: number; // initial velocity in m/s
  a: number; // acceleration in m/s^2 (0 for MRU)
  playbackSpeed: number; // 0.5x, 1x, 2x
  showVectors: boolean;
  showStrobe: boolean; // shadow markers every 1s
  showGraphs: boolean;
  showSpeechBubble: boolean;
  isDragging: boolean;
  maxTrackMeters: number; // default e.g. 100m or 200m
}

export interface SimulationDataPoint {
  t: number;
  x: number;
  v: number;
  a: number;
}

export interface StrobeMarker {
  t: number;
  x: number;
}
