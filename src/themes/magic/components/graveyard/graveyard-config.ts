export const GRAVEYARD_CONFIG = {
  // Virtual world
  rowSpacing: 1100,
  tombstoneOffset: 390,

  // Tombstone dimensions in world units
  tombstoneWidth: 420,
  tombstoneHeight: 480,

  // Ground texture
groundTileSize: 650,
groundRenderStep: 2,
  // Camera
  focalLength: 900,
  cameraHeight: 420,
  horizon: 0.36,

  // Depth visibility
  nearPlane: 100,
  farPlane: 1700,
  initialDepth: 950,

  // Scroll distances in viewport heights
  transitionScroll: 1.62,
  scrollPerRow: 1.6,
  exitScroll: 1,
};

export function getGraveyardRows(projectCount: number) {
  return Math.ceil(projectCount / 2);
}

export function getGraveyardDistance(projectCount: number) {
  return (
    getGraveyardRows(projectCount) *
    GRAVEYARD_CONFIG.rowSpacing
  );
}