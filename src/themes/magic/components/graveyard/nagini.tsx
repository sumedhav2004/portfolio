"use client";

import { useEffect, useRef } from "react";
import { calculateNaginiPose } from "./nagini-animation";
import { renderNagini } from "./nagini-engine";

export interface NaginiState {
  progress: number;
  worldReveal: number;
  cameraZ: number;
}

interface NaginiProps {
  animationState: {
    current: NaginiState;
  };
}

export default function Nagini({
  animationState,
}: NaginiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;

    let previousProgress = -1;
    let needsRender = true;

    const bodyImage = new Image();

bodyImage.onload = () => {
  console.log("[Nagini] Body texture loaded", {
    width: bodyImage.naturalWidth,
    height: bodyImage.naturalHeight,
    src: bodyImage.src,
  });

  needsRender = true;
};

bodyImage.onerror = () => {
  console.error(
    "[Nagini] Failed to load body texture:",
    bodyImage.src
  );
};

bodyImage.src =
  "/themes/magic/elements/graveyard/nagini-texture.png";

    const headImage = new Image();
    headImage.onload = () => {
    needsRender = true;
    };
    headImage.src =
    "/themes/magic/elements/graveyard/nagini-head.png";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      needsRender = true;
    };

    const observer = new ResizeObserver(resize);

    observer.observe(canvas);

    resize();

    const draw = () => {
      const progress = animationState.current.progress;

      if (
        needsRender ||
        progress !== previousProgress
      ) {
        const pose = calculateNaginiPose(
          progress,
          width,
          height
        );

        renderNagini(
            ctx,
            pose,
            width,
            height,
            headImage,
            bodyImage
        );

        previousProgress = progress;
        needsRender = false;
      }

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      bodyImage.onload = null;
      headImage.onload = null;
      bodyImage.onerror = null;
    };
  }, [animationState]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}