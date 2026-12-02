import type { SnakePose } from "./nagini-animation";
import { renderBodyTexture } from "./nagini-texture";

export function renderNagini(
  ctx: CanvasRenderingContext2D,
  pose: SnakePose,
  width: number,
  height: number,
  headImage?: HTMLImageElement,
  bodyImage?: HTMLImageElement
) {
  ctx.clearRect(0, 0, width, height);

  const { points, headAngle } = pose;

  const left: { x: number; y: number }[] = [];
  const right: { x: number; y: number }[] = [];

  for (let i = 0; i < points.length; i++) {
    const point = points[i];

    const previous = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];

    const dx = next.x - previous.x;
    const dy = next.y - previous.y;

    const length = Math.hypot(dx, dy) || 1;

    const nx = -dy / length;
    const ny = dx / length;

    left.push({
      x: point.x + nx * point.radius,
      y: point.y + ny * point.radius,
    });

    right.push({
      x: point.x - nx * point.radius,
      y: point.y - ny * point.radius,
    });
  }

  // Continuous body silhouette
  const body = new Path2D();

  body.moveTo(left[0].x, left[0].y);

  for (const point of left) {
    body.lineTo(point.x, point.y);
  }

  for (let i = right.length - 1; i >= 0; i--) {
    body.lineTo(right[i].x, right[i].y);
  }

  body.closePath();

  ctx.save();

  ctx.fillStyle = "#344332";
  ctx.fill(body);

  ctx.clip(body);

  // Cylindrical shading along the body
  for (let i = points.length - 2; i >= 0; i--) {
    const a = points[i];
    const b = points[i + 1];

    const gradient = ctx.createLinearGradient(
      left[i].x,
      left[i].y,
      right[i].x,
      right[i].y
    );

    gradient.addColorStop(0, "#25343b");
    gradient.addColorStop(0.18, "#61776b");
    gradient.addColorStop(0.42, "#526348");
    gradient.addColorStop(0.72, "#303e2c");
    gradient.addColorStop(1, "#101a17");

    ctx.beginPath();
    ctx.moveTo(left[i].x, left[i].y);
    ctx.lineTo(left[i + 1].x, left[i + 1].y);
    ctx.lineTo(right[i + 1].x, right[i + 1].y);
    ctx.lineTo(right[i].x, right[i].y);
    ctx.closePath();

    ctx.fillStyle = gradient;
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 0.7;

    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();

  // Apply detailed scales over the procedural body.
if (
  bodyImage?.complete &&
  bodyImage.naturalWidth > 0
) {
  ctx.save();

  ctx.clip(body);

  const pattern = ctx.createPattern(
    bodyImage,
    "repeat"
  );

  if (pattern) {
    pattern.setTransform(
      new DOMMatrix().scale(0.15)
    );

    ctx.fillStyle = pattern;
    ctx.fill(body);
  }

  ctx.restore();
}

// Atmospheric depth shading
if (pose.perspective > 0) {
  const head = points[0];
  const tail = points[points.length - 1];

  const depthGradient = ctx.createLinearGradient(
    head.x,
    head.y,
    tail.x,
    tail.y
  );

  depthGradient.addColorStop(
    0,
    "rgba(3, 9, 15, 0)"
  );

  depthGradient.addColorStop(
    0.45,
    `rgba(3, 9, 15, ${pose.perspective * 0.12})`
  );

  depthGradient.addColorStop(
    1,
    `rgba(3, 9, 15, ${pose.perspective * 0.65})`
  );

  ctx.save();

  ctx.fillStyle = depthGradient;
  ctx.fill(body);

  ctx.restore();
}

  // Subtle outline
  ctx.strokeStyle = "#111c1b";
  ctx.lineWidth = 1;
  ctx.stroke(body);

  // Textured Nagini head
if (
  headImage?.complete &&
  headImage.naturalWidth > 0
) {
  const head = points[0];
  const radius = head.radius;

  const spriteWidth = radius * 4.8;

  const spriteHeight =
    spriteWidth *
    (headImage.naturalHeight /
      headImage.naturalWidth);

  ctx.save();

  ctx.translate(head.x, head.y);

  ctx.rotate(headAngle - Math.PI / 2);

  ctx.drawImage(
    headImage,
    -spriteWidth / 2,
    -spriteHeight * 0.35,
    spriteWidth,
    spriteHeight
  );

  ctx.restore();

  return;
}

  // Temporary procedural head
  const head = points[0];
  const r = head.radius;

  ctx.save();

  ctx.translate(head.x, head.y);
  ctx.rotate(headAngle - Math.PI / 2);
  ctx.scale(r, r);

  const headGradient = ctx.createLinearGradient(-1.4, 0, 1.4, 0);

  headGradient.addColorStop(0, "#263b3b");
  headGradient.addColorStop(0.4, "#65765b");
  headGradient.addColorStop(1, "#1d2b23");

  ctx.beginPath();
  ctx.moveTo(-0.72, -0.9);
  ctx.bezierCurveTo(-1.6, -0.4, -1.5, 0.7, -0.9, 1.2);
  ctx.quadraticCurveTo(0, 2.2, 0.9, 1.2);
  ctx.bezierCurveTo(1.5, 0.7, 1.6, -0.4, 0.72, -0.9);
  ctx.closePath();

  ctx.fillStyle = headGradient;
  ctx.fill();

  ctx.strokeStyle = "#17231e";
  ctx.lineWidth = 0.06;
  ctx.stroke();

  // Eyes
  for (const side of [-1, 1]) {
    ctx.save();

    ctx.translate(side * 0.78, 0.45);
    ctx.rotate(side * -0.35);

    ctx.fillStyle = "#d0dc70";

    ctx.beginPath();
    ctx.ellipse(0, 0, 0.29, 0.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#080d08";

    ctx.beginPath();
    ctx.ellipse(0, 0, 0.055, 0.17, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Mouth
  ctx.beginPath();
  ctx.moveTo(-0.65, 1.15);
  ctx.quadraticCurveTo(0, 1.65, 0.65, 1.15);

  ctx.strokeStyle = "#0c1510";
  ctx.lineWidth = 0.09;
  ctx.stroke();

  ctx.restore();
}