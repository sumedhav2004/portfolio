"use client";

import { useRef } from "react";
import { useGSAP } from "@/src/lib/animations/gsap";

import Nagini, {
  type NaginiState,
} from "../../../components/graveyard/nagini";

import { createGraveyardAnimation } from "./graveyard-animation";

export default function Graveyard() {
  const sectionRef = useRef<HTMLElement>(null);
  const descentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const animationState = useRef<NaginiState>({
    progress: 0,
  });

  useGSAP(
    () => {
      if (
        !sectionRef.current ||
        !descentRef.current ||
        !stageRef.current
      ) {
        return;
      }

      createGraveyardAnimation({
        section: sectionRef.current,
        descent: descentRef.current,
        stage: stageRef.current,
        animationState: animationState.current,
      });
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="graveyard"
      data-scene="graveyard"
      className="relative isolate w-full bg-black"
      style={{ overflow: "visible" }}
    >
      {/* Extended underground descent */}
      <div
        ref={descentRef}
        className="relative h-[250svh] w-full"
      >
        {/* Continuous animation stage */}
        <div
          ref={stageRef}
          className="absolute bottom-0 h-[100svh] w-full"
        >
          <div
            data-scene-layer="environment"
            className="absolute inset-0 z-0 pointer-events-none"
          />

          <div className="absolute inset-0 z-10 pointer-events-none">
            <Nagini animationState={animationState} />
          </div>
        </div>

        {/* Original underground ceiling */}
        <div className="absolute top-0 left-0 z-20 w-full pointer-events-none">
          <img
            src="/themes/magic/background/graveyard/forest-underground.png"
            className="block h-auto w-full"
            alt=""
          />
        </div>
      </div>
    </section>
  );
}