export type CameraState = {
  x: number;
  y: number;
  scale: number;
};

/** Scroll progress where each full-size screen is fully framed. */
export const SCREEN_PROGRESS: number[] = [0.02, 0.38, 0.7, 0.98];

/** x is in vw, y is in vh. These mirror the 2x2 canvas in FeaturedWorksList. */
export const SCREEN_CAMERAS: CameraState[] = [
  { x: 50, y: 50, scale: 1 },
  { x: -50, y: 50, scale: 1 },
  { x: 50, y: -50, scale: 1 },
  { x: -50, y: -50, scale: 1 },
];

export const OVERVIEW_CAMERA: CameraState = { x: 0, y: 0, scale: 0.35 };

const KEYFRAMES: { p: number; camera: CameraState }[] = [
  { p: 0, camera: SCREEN_CAMERAS[0] },
  { p: 0.08, camera: SCREEN_CAMERAS[0] },
  { p: 0.18, camera: OVERVIEW_CAMERA },
  { p: 0.24, camera: OVERVIEW_CAMERA },
  { p: 0.34, camera: SCREEN_CAMERAS[1] },
  { p: 0.42, camera: SCREEN_CAMERAS[1] },
  { p: 0.52, camera: OVERVIEW_CAMERA },
  { p: 0.57, camera: OVERVIEW_CAMERA },
  { p: 0.66, camera: SCREEN_CAMERAS[2] },
  { p: 0.74, camera: SCREEN_CAMERAS[2] },
  { p: 0.83, camera: OVERVIEW_CAMERA },
  { p: 0.87, camera: OVERVIEW_CAMERA },
  { p: 0.94, camera: SCREEN_CAMERAS[3] },
  { p: 1, camera: SCREEN_CAMERAS[3] },
];

function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

export function clampProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  return Math.min(1, Math.max(0, progress));
}

export function cameraAtProgress(progress: number): CameraState {
  const p = clampProgress(progress);

  for (let i = 0; i < KEYFRAMES.length - 1; i += 1) {
    const current = KEYFRAMES[i];
    const next = KEYFRAMES[i + 1];
    if (p >= current.p && p <= next.p) {
      const span = next.p - current.p;
      const amount = span === 0 ? 0 : (p - current.p) / span;
      return {
        x: lerp(current.camera.x, next.camera.x, amount),
        y: lerp(current.camera.y, next.camera.y, amount),
        scale: lerp(current.camera.scale, next.camera.scale, amount),
      };
    }
  }

  return { ...KEYFRAMES[KEYFRAMES.length - 1].camera };
}

/**
 * Returns -1 for the grid/overview phases, otherwise the focused screen index.
 */
export function stageAtProgress(progress: number): number {
  const p = clampProgress(progress);
  const isOverview =
    (p > 0.14 && p < 0.28) || (p > 0.47 && p < 0.61) || (p > 0.79 && p < 0.9);

  if (isOverview) return -1;
  if (p < 0.28) return 0;
  if (p < 0.61) return 1;
  if (p < 0.9) return 2;
  return 3;
}

/**
 * A jump is one arc: current camera -> shared overview -> target camera.
 * It deliberately contains no keyframes for the screens in between.
 */
export function jumpCameraKeyframes(
  from: CameraState,
  to: CameraState,
): { x: number[]; y: number[]; scale: number[] } {
  return {
    x: [from.x, OVERVIEW_CAMERA.x, to.x],
    y: [from.y, OVERVIEW_CAMERA.y, to.y],
    scale: [from.scale, OVERVIEW_CAMERA.scale, to.scale],
  };
}
