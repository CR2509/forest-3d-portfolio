import * as THREE from 'three';
import { CAMERA_CURVE_POINTS } from '@/lib/constants';

let curve: THREE.CatmullRomCurve3 | null = null;

function getCurve() {
  if (!curve) {
    const points = CAMERA_CURVE_POINTS.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);
  }
  return curve;
}

/** t in [0, 1] — position along curved path */
export function getCameraPosition(t: number): THREE.Vector3 {
  const clamped = Math.max(0, Math.min(1, t));
  return getCurve().getPoint(clamped);
}

/** Look-at point slightly ahead on path for natural camera look */
export function getCameraLookAt(t: number): THREE.Vector3 {
  const ahead = Math.min(1, t + 0.08);
  return getCurve().getPoint(ahead);
}
