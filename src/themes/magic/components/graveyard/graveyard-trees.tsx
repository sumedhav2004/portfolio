"use client";

import { useEffect, useRef } from "react";

import type { NaginiState } from "./nagini";
import { GRAVEYARD_CONFIG } from "./graveyard-config";
import { projectWorldPoint } from "./graveyard-camera";

interface GraveyardTreesProps {
  animationState: {
    current: NaginiState;
  };
  projectCount: number;
}

export default function GraveyardTrees({
  animationState,
  projectCount,
}: GraveyardTreesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const treeRefs = useRef<
    (HTMLImageElement | null)[]
  >([]);

  const rows = Math.ceil(projectCount / 2) + 2;

  const trees = Array.from(
    { length: rows * 2 },
    (_, index) => {
      const row = Math.floor(index / 2);
      const side = index % 2 === 0 ? -1 : 1;

      return {
        x: side * (780 + (row % 3) * 100),

        y: 0,

        z: 1350 - row * 850,

        size: 0.85 + (index % 4) * 0.12,

        flip: side === 1 ? -1 : 1,
      };
    }
  );

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let frame = 0;
    let width = container.clientWidth;
    let height = container.clientHeight;

    let previousCameraZ = NaN;
    let needsRender = true;

    const observer = new ResizeObserver(() => {
      width = container.clientWidth;
      height = container.clientHeight;
      needsRender = true;
    });

    observer.observe(container);

    const draw = () => {
      const { cameraZ } = animationState.current;

      if (
        needsRender ||
        previousCameraZ !== cameraZ
      ) {
        trees.forEach((tree, index) => {
          const element = treeRefs.current[index];

          if (!element) return;

          const projected = projectWorldPoint(
            tree,
            cameraZ,
            width,
            height
          );

          if (!projected.visible) {
            element.style.visibility = "hidden";
            return;
          }

          const scale =
            projected.scale * tree.size;

          const farFade = Math.min(
            1,
            Math.max(
              0,
              (GRAVEYARD_CONFIG.farPlane -
                projected.depth) / 500
            )
          );

          const nearFade = Math.min(
            1,
            Math.max(
              0,
              (projected.depth -
                GRAVEYARD_CONFIG.nearPlane) / 150
            )
          );

          element.style.visibility = "visible";

          element.style.opacity = String(
            farFade * nearFade
          );

          element.style.zIndex = String(
            Math.floor(
              GRAVEYARD_CONFIG.farPlane -
                projected.depth
            )
          );

          element.style.transform = `
            translate3d(
              ${projected.x}px,
              ${projected.y}px,
              0
            )
            translate(-50%, -100%)
            scale(${scale * tree.flip}, ${scale})
          `;
        });

        previousCameraZ = cameraZ;
        needsRender = false;
      }

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animationState, projectCount]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 isolate pointer-events-none"
    >
      {trees.map((_, index) => (
        <img
          key={index}
          ref={(element) => {
            treeRefs.current[index] = element;
          }}
          src="/themes/magic/elements/graveyard/tree.png"
          alt=""
          draggable={false}
          className="absolute top-0 left-0 select-none"
          style={{
            width: 900,
            height: 1400,
            maxWidth: "none",
            objectFit: "contain",
            objectPosition: "center bottom",
            transformOrigin: "center bottom",
            visibility: "hidden",
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}