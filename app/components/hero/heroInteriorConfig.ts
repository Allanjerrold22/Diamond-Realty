/**
 * Hero interior framing — tune these values to place the living room.
 *
 * Quick workflow:
 * 1. Run dev server — click **Adjust view** (top-right of hero 3D area)
 * 2. Or open `/?heroDebug=1`
 * 3. Orbit / pan / zoom / keyboard until the room looks right
 * 4. Click **Copy & done** or press `C` — values logged to console
 * 5. Paste into `camera`, `modelRotation`, `lightRotation`, `lightPosition` below
 */
export const HERO_INTERIOR = {
  /** Extra rotation on the model (radians). Sketchfab exports are often pre-rotated. */
  modelRotation: [0, 0.199, 0] as [number, number, number],

  /** Uniform scale after auto-centering */
  modelScale: 1,

  /** Target size used when normalizing the bounding box */
  fitSize: 5.4,

  camera: {
    /** Point the camera looks at (room focal point) */
    lookAt: [-6.059, -1.738, 0] as [number, number, number],

    /** Camera at page load (scroll 0) */
    start: { azimuth: 1.74, elevation: 0.186, distance: 9.195 },

    /** Camera after scrolling — zooms in a bit further */
    end: { azimuth: 1.74, elevation: 0.168, distance: 7.35 },

    fov: 38,
  },

  /** Rotation of the local light rig around model center (radians) */
  lightRotation: [-2.394, 0, 5.072] as [number, number, number],

  /** Offset of the light rig from model center */
  lightPosition: [4.55, 7.73, -22.25] as [number, number, number],
} as const;

export type SphericalCamera = {
  azimuth: number;
  elevation: number;
  distance: number;
};

/** Convert spherical coordinates to a camera position around `lookAt`. */
export function sphericalToPosition(
  lookAt: [number, number, number],
  { azimuth, elevation, distance }: SphericalCamera
): [number, number, number] {
  const cosEl = Math.cos(elevation);
  return [
    lookAt[0] + distance * cosEl * Math.sin(azimuth),
    lookAt[1] + distance * Math.sin(elevation),
    lookAt[2] + distance * cosEl * Math.cos(azimuth),
  ];
}

export function lerpSpherical(
  a: SphericalCamera,
  b: SphericalCamera,
  t: number
): SphericalCamera {
  return {
    azimuth: a.azimuth + (b.azimuth - a.azimuth) * t,
    elevation: a.elevation + (b.elevation - a.elevation) * t,
    distance: a.distance + (b.distance - a.distance) * t,
  };
}
