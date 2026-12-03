"use client";

import { useEffect, useRef } from "react";

import type { Project } from "@/src/data/projects";
import type { NaginiState } from "./nagini";

import Tombstone from "./tombstone";
import { projectWorldPoint } from "./graveyard-camera";
import { GRAVEYARD_CONFIG } from "./graveyard-config";
import GraveyardGround from "./graveyard-ground";
import GraveyardTrees from "./graveyard-trees";

interface GraveyardWorldProps {
  projects: Project[];

  animationState: {
    current: NaginiState;
  };
}

export default function GraveyardWorld({
  projects,
  animationState,
}: GraveyardWorldProps) {
  const worldRef = useRef<HTMLDivElement>(null);

  const tombstoneRefs = useRef<
    (HTMLDivElement | null)[]
  >([]);

  useEffect(() => {
    const world = worldRef.current;

    if (!world) return;

    const config = GRAVEYARD_CONFIG;

    let frame = 0;

    let width = world.clientWidth;
    let height = world.clientHeight;

    let previousCameraZ = -1;
    let previousReveal = -1;

    let needsRender = true;

    const observer = new ResizeObserver(() => {
      width = world.clientWidth;
      height = world.clientHeight;

      needsRender = true;
    });

    observer.observe(world);

    const draw = () => {
      const { cameraZ, worldReveal } =
        animationState.current;

      if (
        needsRender ||
        cameraZ !== previousCameraZ ||
        worldReveal !== previousReveal
      ) {
        world.style.opacity = String(worldReveal);

        projects.forEach((_, index) => {
          const element = tombstoneRefs.current[index];

          if (!element) return;

          const row = Math.floor(index / 2);

          const side = index % 2 === 0 ? -1 : 1;

          const position = {
            x: side * config.tombstoneOffset,
            y: 0,
            z: config.initialDepth - row * config.rowSpacing,
          };

          const projected = projectWorldPoint(
            position,
            cameraZ,
            width,
            height
          );

          if (!projected.visible) {
            element.style.visibility = "hidden";
            return;
          }

          element.style.visibility = "visible";

          const fog = Math.min(
            1,
            Math.max(
              0,
              (config.farPlane - projected.depth) / 450
            )
          );

          const nearFade = Math.min(
            1,
            Math.max(
              0,
              (projected.depth - config.nearPlane) / 150
            )
          );

          element.style.opacity = String(
            fog * nearFade
          );

          element.style.zIndex = String(
            Math.floor(
              config.farPlane - projected.depth
            )
          );

          element.style.transform = `
            translate3d(
              ${projected.x}px,
              ${projected.y}px,
              0
            )
            translate(-50%, -100%)
            scale(${projected.scale})
          `;
        });

        previousCameraZ = cameraZ;
        previousReveal = worldReveal;

        needsRender = false;
      }

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [projects, animationState]);

  return (
    <div
      ref={worldRef}
      className="absolute inset-0 overflow-hidden"
      style={{ opacity: 0 }}
    >
      {/* Far distant forest */}
<div
  className="absolute inset-0 pointer-events-none z-0"
>
    <h2 className="absolute left-1/3 top-5">Projects and Works</h2>
  <img
    src="/themes/magic/elements/graveyard/distant-forest.png"
    alt=""
    draggable={false}
    className="absolute left-0 w-full select-none"
    style={{
      bottom: "52%",
      height: "38%",
      objectFit: "fill",
      opacity: 0.95,
      filter: "brightness(0.65) saturate(0.65)",
    }}
  />
</div>

      {/* Temporary graveyard ground */}
      <GraveyardGround
        animationState={animationState}
        />

        <GraveyardTrees
        animationState={animationState}
        projectCount={projects.length}
        />

        {/* Independent project tombstones */}

      {/* Independent project tombstones */}
      <div className="absolute inset-0 isolate">
        {projects.map((project, index) => (
          <div
            key={project.name}
            ref={(element) => {
              tombstoneRefs.current[index] = element;
            }}
            className="absolute left-0 top-0"
            style={{
              width: GRAVEYARD_CONFIG.tombstoneWidth,
              height: GRAVEYARD_CONFIG.tombstoneHeight,

              transformOrigin: "center bottom",

              visibility: "hidden",

              willChange: "transform, opacity",
            }}
          >
            <Tombstone
              project={project}
              index={index}
            />
          </div>
        ))}
      </div>
    </div>
  );
}