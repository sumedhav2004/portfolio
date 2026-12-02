export interface SnakePoint {
  x: number;
  y: number;
  radius: number;
}

export interface SnakePose {
  points: SnakePoint[];
  perspective: number;
  headAngle: number;
}

export const NAGINI_CONFIG = {
  segments: 240,

  descentEnd: 0.50,

  perspectiveStart: 0.50,
  perspectiveEnd: 0.68,

  amplitude: 0.095,
  waves: 1.65,

  bodyLength: 1.15,
  bodyRadius: 0.038,
};

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const lerp = (a: number, b: number, t: number) =>
  a + (b - a) * t;

export function smoothstep(min: number, max: number, value: number) {
  const t = clamp((value - min) / (max - min));

  return t * t * (3 - 2 * t);
}

export function calculateNaginiPose(
  progress: number,
  width: number,
  height: number
): SnakePose {
  const config = NAGINI_CONFIG;

  const unit = Math.min(width, height);

  const perspective = smoothstep(
    config.perspectiveStart,
    config.perspectiveEnd,
    progress
  );

  const descent = clamp(progress / config.descentEnd);

  const headY = lerp(
    -unit * 0.20,
    height * 0.78,
    descent
  );

  const bodyLength = height * config.bodyLength;

  const amplitude = unit * config.amplitude;

  const phase = progress * Math.PI * 14;

  const points: SnakePoint[] = [];

  for (let i = 0; i <= config.segments; i++) {
    // 0 = head, 1 = tail
    const t = i / config.segments;

    const distance = t * bodyLength;

    const wave = Math.sin(
      t * Math.PI * 2 * config.waves - phase
    );

    const taper = Math.pow(1 - t, 0.48);

    const thickness =
      (0.76 + 0.24 * Math.sin(t * Math.PI)) * taper;

    // Original vertical projection
    const verticalX =
      width * 0.5 +
      wave * amplitude * (1 - t * 0.35);

    const verticalY = headY - distance;

    // Simulated perspective projection
    const depthScale = 1 / (1 + t * 2.4);

    const perspectiveX =
      width * 0.5 +
      wave * amplitude * 1.35 * depthScale;

    const perspectiveY =
      headY -
      distance * depthScale;

    const scale = lerp(1, depthScale, perspective);

    points.push({
      x: lerp(verticalX, perspectiveX, perspective),
      y: lerp(verticalY, perspectiveY, perspective),
      radius: Math.max(
        0.15,
        unit * config.bodyRadius * thickness * scale
      ),
    });
  }

  const head = points[0];
  const neck = points[1];

  const headAngle = Math.atan2(
    head.y - neck.y,
    head.x - neck.x
  );

  return {
    points,
    perspective,
    headAngle,
  };
}