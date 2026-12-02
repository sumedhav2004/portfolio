interface Point {
  x: number;
  y: number;
}

export function drawTexturedTriangle(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  source: [Point, Point, Point],
  destination: [Point, Point, Point]
) {
  const [s0, s1, s2] = source;
  const [d0, d1, d2] = destination;

  const denominator =
    s0.x * (s1.y - s2.y) +
    s1.x * (s2.y - s0.y) +
    s2.x * (s0.y - s1.y);

  if (Math.abs(denominator) < 0.000001) return;

  const a =
    (d0.x * (s1.y - s2.y) +
      d1.x * (s2.y - s0.y) +
      d2.x * (s0.y - s1.y)) /
    denominator;

  const b =
    (d0.y * (s1.y - s2.y) +
      d1.y * (s2.y - s0.y) +
      d2.y * (s0.y - s1.y)) /
    denominator;

  const c =
    (d0.x * (s2.x - s1.x) +
      d1.x * (s0.x - s2.x) +
      d2.x * (s1.x - s0.x)) /
    denominator;

  const d =
    (d0.y * (s2.x - s1.x) +
      d1.y * (s0.x - s2.x) +
      d2.y * (s1.x - s0.x)) /
    denominator;

  const e = d0.x - a * s0.x - c * s0.y;
  const f = d0.y - b * s0.x - d * s0.y;

  ctx.save();

  ctx.beginPath();
  ctx.moveTo(d0.x, d0.y);
  ctx.lineTo(d1.x, d1.y);
  ctx.lineTo(d2.x, d2.y);
  ctx.closePath();

  ctx.clip();

  ctx.transform(a, b, c, d, e, f);

  ctx.drawImage(image, 0, 0);

  ctx.restore();
}

export function renderBodyTexture(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  left: Point[],
  right: Point[]
) {
  const textureWidth = image.naturalWidth;
  const textureHeight = image.naturalHeight;

  const segments = left.length - 1;

  if (segments < 1) return;

  const meshStep = 2;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "medium";

  for (let end = segments; end > 0; end -= meshStep) {
    const start = Math.max(0, end - meshStep);

    const v0 =
      textureHeight * (1 - start / segments);

    const v1 =
      textureHeight * (1 - end / segments);

    const topLeft = { x: 0, y: v0 };
    const topRight = { x: textureWidth, y: v0 };

    const bottomLeft = { x: 0, y: v1 };
    const bottomRight = { x: textureWidth, y: v1 };

    drawTexturedTriangle(
      ctx,
      image,
      [topLeft, topRight, bottomLeft],
      [left[start], right[start], left[end]]
    );

    drawTexturedTriangle(
      ctx,
      image,
      [topRight, bottomRight, bottomLeft],
      [right[start], right[end], left[end]]
    );
  }
}