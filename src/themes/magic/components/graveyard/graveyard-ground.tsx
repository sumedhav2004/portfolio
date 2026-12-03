"use client";

import { useEffect, useRef } from "react";

import type { NaginiState } from "./nagini";
import { GRAVEYARD_CONFIG } from "./graveyard-config";

interface GroundProps {
  animationState: {
    current: NaginiState;
  };
}

function modulo(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

export default function GraveyardGround({
  animationState,
}: GroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const config = GRAVEYARD_CONFIG;

    let width = 0;
    let height = 0;
    let frame = 0;

    let previousCameraZ = NaN;
    let needsRender = true;

    // Load our illustrated texture.
    const texture = new Image();

    texture.onload = () => {
      needsRender = true;
    };

    texture.onerror = () => {
      console.error("Failed to load graveyard ground texture");
    };

    texture.src =
      "/themes/magic/elements/graveyard/ground-texture.png";

    // Responsive canvas.
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";

      needsRender = true;
    };

    const observer = new ResizeObserver(resize);

    observer.observe(canvas);

    resize();

    function renderGround(cameraZ: number) {
      if (!ctx || width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const horizon = height * config.horizon;

      const viewportScale =
        Math.min(width, height) / 1000;

      const focalLength =
        config.focalLength * viewportScale;

      const tileSize = config.groundTileSize;
      const step = config.groundRenderStep;

      // Fallback ground color.
      ctx.fillStyle = "#18252c";

      ctx.fillRect(
        0,
        horizon,
        width,
        height - horizon
      );

      if (
        !texture.complete ||
        texture.naturalWidth === 0
      ) {
        return;
      }

      const textureWidth = texture.naturalWidth;
      const textureHeight = texture.naturalHeight;

      // Draw horizontal perspective strips.
      for (
        let screenY = Math.floor(horizon) + 1;
        screenY < height;
        screenY += step
      ) {
        const distanceFromHorizon =
          screenY - horizon;

        // Inverse perspective projection.
        const depth =
          (config.cameraHeight * focalLength) /
          distanceFromHorizon;

        // Extremely distant ground is hidden by fog.
        if (depth > config.farPlane * 3) continue;

        const scale = focalLength / depth;

        // Reverse camera movement:
        // depth = worldZ + cameraZ
        const worldZ = depth - cameraZ;

        // Texture coordinate along the ground.
        const textureV =
          modulo(worldZ, tileSize) / tileSize;

        const sourceY = Math.min(
          textureHeight - 1,
          Math.floor(textureV * textureHeight)
        );

        // Project one texture tile into screen space.
        const projectedTileWidth =
          tileSize * scale;

        if (projectedTileWidth < 1) continue;

        // Keep texture aligned with the world center.
        const startX =
          modulo(width / 2, projectedTileWidth) -
          projectedTileWidth;

        // Repeat horizontally across the viewport.
        for (
          let screenX = startX;
          screenX < width;
          screenX += projectedTileWidth
        ) {
          ctx.drawImage(
            texture,

            // Source texture strip.
            0,
            sourceY,
            textureWidth,
            1,

            // Destination perspective strip.
            screenX,
            screenY,
            projectedTileWidth + 0.5,
            Math.min(step + 0.5, height - screenY)
          );
        }
      }

      // Atmospheric depth fog.
      const fog = ctx.createLinearGradient(
        0,
        horizon,
        0,
        height
      );

      fog.addColorStop(0, "#263b49");
      fog.addColorStop(0.08, "rgba(38,59,73,0.95)");
      fog.addColorStop(0.25, "rgba(38,59,73,0.45)");
      fog.addColorStop(0.55, "rgba(15,25,32,0.08)");
      fog.addColorStop(1, "rgba(3,8,12,0.25)");

      ctx.fillStyle = fog;

      ctx.fillRect(
        0,
        horizon,
        width,
        height - horizon
      );
    }

    const draw = () => {
      const { cameraZ } = animationState.current;

      if (
        needsRender ||
        cameraZ !== previousCameraZ
      ) {
        renderGround(cameraZ);

        previousCameraZ = cameraZ;
        needsRender = false;
      }

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();

      cancelAnimationFrame(frame);

      texture.onload = null;
      texture.onerror = null;
    };
  }, [animationState]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="
        absolute inset-0
        h-full w-full
        pointer-events-none
      "
    />
  );
}