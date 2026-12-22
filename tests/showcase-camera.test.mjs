import test from 'node:test';
import assert from 'node:assert/strict';

import {
  cameraAtProgress,
  cameraOnJumpArc,
  clampProgress,
  jumpCameraKeyframes,
  OVERVIEW_CAMERA,
  SCREEN_CAMERAS,
  SCREEN_PROGRESS,
  stageAtProgress,
} from '../src/lib/showcase-camera.ts';

const close = (actual, expected, message) => {
  assert.ok(Math.abs(actual - expected) < 1e-9, `${message}: ${actual} !== ${expected}`);
};

test('clampProgress handles out-of-range and invalid input', () => {
  assert.equal(clampProgress(-5), 0);
  assert.equal(clampProgress(2), 1);
  assert.equal(clampProgress(Number.NaN), 0);
  assert.equal(clampProgress(0.42), 0.42);
});

test('every screen progress maps to its full-size camera', () => {
  SCREEN_PROGRESS.forEach((progress, index) => {
    assert.deepEqual(cameraAtProgress(progress), SCREEN_CAMERAS[index]);
    assert.equal(stageAtProgress(progress), index);
  });
});

test('overview ranges map to the overview camera and stage -1', () => {
  assert.deepEqual(cameraAtProgress(0.21), OVERVIEW_CAMERA);
  assert.deepEqual(cameraAtProgress(0.545), OVERVIEW_CAMERA);
  assert.deepEqual(cameraAtProgress(0.85), OVERVIEW_CAMERA);
  assert.equal(stageAtProgress(0.21), -1);
  assert.equal(stageAtProgress(0.545), -1);
  assert.equal(stageAtProgress(0.85), -1);
});

test('cameraAtProgress clamps and interpolates', () => {
  assert.deepEqual(cameraAtProgress(-100), SCREEN_CAMERAS[0]);
  assert.deepEqual(cameraAtProgress(100), SCREEN_CAMERAS[3]);

  const mid = cameraAtProgress(0.13);
  close(mid.x, 25, 'x midpoint');
  close(mid.y, 25, 'y midpoint');
  close(mid.scale, 0.675, 'scale midpoint');
});

test('stageAtProgress respects exact overview boundaries', () => {
  assert.equal(stageAtProgress(0), 0);
  assert.equal(stageAtProgress(0.14), 0);
  assert.equal(stageAtProgress(0.15), -1);
  assert.equal(stageAtProgress(0.28), 1);
  assert.equal(stageAtProgress(0.47), 1);
  assert.equal(stageAtProgress(0.48), -1);
  assert.equal(stageAtProgress(0.61), 2);
  assert.equal(stageAtProgress(0.79), 2);
  assert.equal(stageAtProgress(0.8), -1);
  assert.equal(stageAtProgress(0.9), 3);
  assert.equal(stageAtProgress(1), 3);
});

test('jump 1 -> 4 is a single arc with no intermediate screen keyframes', () => {
  const from = SCREEN_CAMERAS[0];
  const to = SCREEN_CAMERAS[3];
  const keys = jumpCameraKeyframes(from, to);

  assert.deepEqual(keys, {
    x: [50, 0, -50],
    y: [50, 0, -50],
    scale: [1, 0.35, 1],
  });

  const states = keys.x.map((x, i) => ({ x, y: keys.y[i], scale: keys.scale[i] }));
  assert.ok(
    !states.some((state) => state.x === -50 && state.y === 50),
    'must not frame screen 2 on the way to screen 4',
  );
  assert.ok(
    !states.some((state) => state.x === 50 && state.y === -50),
    'must not frame screen 3 on the way to screen 4',
  );
});

test('adjacent and reverse jumps use the same single-arc shape', () => {
  assert.deepEqual(jumpCameraKeyframes(SCREEN_CAMERAS[0], SCREEN_CAMERAS[1]), {
    x: [50, 0, -50],
    y: [50, 0, 50],
    scale: [1, 0.35, 1],
  });

  assert.deepEqual(jumpCameraKeyframes(SCREEN_CAMERAS[3], SCREEN_CAMERAS[0]), {
    x: [-50, 0, 50],
    y: [-50, 0, 50],
    scale: [1, 0.35, 1],
  });
});

test('cameraOnJumpArc hits from, overview, to and clamps out-of-range t', () => {
  const from = SCREEN_CAMERAS[0];
  const to = SCREEN_CAMERAS[3];
  assert.deepEqual(cameraOnJumpArc(from, to, 0), from);
  assert.deepEqual(cameraOnJumpArc(from, to, 0.5), OVERVIEW_CAMERA);
  assert.deepEqual(cameraOnJumpArc(from, to, 1), to);
  assert.deepEqual(cameraOnJumpArc(from, to, -2), from);
  assert.deepEqual(cameraOnJumpArc(from, to, 9), to);
  close(cameraOnJumpArc(from, to, 0.25).x, 25, 'quarter-arc x');
});
