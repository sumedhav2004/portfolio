import { GRAVEYARD_CONFIG } from "./graveyard-config";

export interface WorldPoint {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  scale: number;
  depth: number;
  visible: boolean;
}

export function projectWorldPoint(
  point: WorldPoint,
  cameraZ: number,
  width: number,
  height: number
): ProjectedPoint {
  const config = GRAVEYARD_CONFIG;

  const depth = point.z + cameraZ;

  if (
    depth <= config.nearPlane ||
    depth >= config.farPlane
  ) {
    return {
      x: 0,
      y: 0,
      scale: 0,
      depth,
      visible: false,
    };
  }

  const viewportScale =
    Math.min(width, height) / 1000;

  const focalLength =
    config.focalLength * viewportScale;

  const scale = focalLength / depth;

  return {
    x: width / 2 + point.x * scale,

    y:
      height * config.horizon +
      (config.cameraHeight - point.y) * scale,

    scale,
    depth,
    visible: true,
  };
}