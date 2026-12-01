
"use client";

import { useEffect, useRef } from "react";
import { createDementorAnimation } from "../../../components/forbidden-forest/dementors-animation";
import { createWandAnimation } from "../../../components/forbidden-forest/wand-animation";
import { createPatronusAnimation } from "../../../components/forbidden-forest/patronus-animation"; 
import SkillSection from "../../../components/forbidden-forest/skill-section";
import Patronus from "../../../components/forbidden-forest/patronus";
import { createPatronusStagAnimation } from "../../../components/forbidden-forest/patronus-stag-animation";
import { createDementorsRepelAnimation } from "../../../components/forbidden-forest/dementors-repel-animation";

export default function ForbiddenForestScene() {
  const layerRef = useRef(null)
  const wandTimelineRef = useRef<ReturnType<typeof createWandAnimation>>(null);
  const patronusTimelineRef = useRef<ReturnType<typeof createPatronusAnimation> | null>(null);
  const patronusStagTimelineRef = useRef<ReturnType<typeof createPatronusStagAnimation>>(null);
  const dementorsRepelTimelineRef = useRef<ReturnType<typeof createDementorsRepelAnimation>>(null);
  const dementorsRepelledRef = useRef(false);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const dementorCleanup = createDementorAnimation(layer);

    const wandTimeline = createWandAnimation(layer);
    wandTimelineRef.current = wandTimeline;

    const patronusTimeline = createPatronusAnimation(layer);
    patronusTimelineRef.current = patronusTimeline;

    const patronusStagTimeline = createPatronusStagAnimation(layer);
    patronusStagTimelineRef.current = patronusStagTimeline;

    const dementorsRepelTimeline = createDementorsRepelAnimation(layer);
    dementorsRepelTimelineRef.current = dementorsRepelTimeline;

    return () => {
      dementorCleanup();
      wandTimeline?.kill();
      wandTimelineRef.current = null;
      patronusTimeline?.kill();
      patronusTimelineRef.current = null;
      patronusStagTimeline?.kill();
      patronusStagTimelineRef.current = null;
      dementorsRepelTimeline?.kill();
      dementorsRepelTimelineRef.current = null;
      dementorsRepelledRef.current = false;
    };
  }, []);
  return (
    <section
      ref={layerRef}
      id="forbidden-forest"
      data-scene="forbidden-forest"
      className="relative isolate h-[140svh] min-h-[140svh] w-full overflow-hidden bg-black"
    >
      <div className="absolute inset-0 z-0">
        {/* Underground rocks */}
        <img
          src="/themes/magic/background/forbidden-forest/underground-rocks.png"
          alt=""
          className="absolute top-[-120px] left-0 z-0 h-auto w-full object-contain"
        />

        {/* Chamber background */}
        <div className="inset-0 absolute">
          <img
            src="/themes/magic/background/forbidden-forest/distant-forest.png"
            alt=""
            className="absolute bottom-40 left-0 z-10 h-auto w-full object-contain object-bottom"
          />
        </div>
      </div>
      <div className="absolute inset-0 z-10">
        <img 
          src="/themes/magic/background/forbidden-forest/middle-forest.png" 
          alt=""
          className="absolute bottom-25 left-0 h-auto w-full object-contain object-bottom"
        />
      </div>

      <div className="absolute inset-0 z-20">
        <img 
          src="/themes/magic/background/forbidden-forest/lake.png" 
          alt=""
          className="absolute bottom-0 left-0 h-auto w-full object-contain object-bottom"
        />

        <div data-dementor="dementor1" className="absolute inset-0 ">
          <img 
            src="/themes/magic/elements/forbidden-forest/dementor1.png"
            alt=""
            className="absolute w-40 bottom-50 left-1/4 opacity-90"
          />
        </div>
      </div>

      <div className="absolute inset-0 z-30">
        <img 
          src="/themes/magic/elements/forbidden-forest/trees.png" 
          alt=""
          className="absolute bottom-0 left-0 h-auto w-full object-contain object-bottom"
        />
      </div>

      <div className="absolute inset-0 z-40">
        <img 
          src="/themes/magic/elements/forbidden-forest/rocky-foreground.png" 
          alt=""
          className="absolute bottom-[-10] left-0 h-auto w-full object-contain object-bottom"
        />
        <div data-dementor="dementor3" className="absolute inset-0 ">
          <img 
            src="/themes/magic/elements/forbidden-forest/dementor3.png"
            alt=""
            className="absolute w-50 bottom-50 left-3/4 opacity-90"
          />
        </div>

        <div data-dementor="dementor2" className="absolute inset-0 ">
          <img 
            src="/themes/magic/elements/forbidden-forest/dementor2.png"
            alt=""
            className="absolute w-50 bottom-80 left-10 opacity-90"
          />
        </div>

      </div>

      <div className="absolute inset-0 z-50">
        <div data-dementor="dementor4" className="absolute inset-0 ">
          <img 
            src="/themes/magic/elements/forbidden-forest/dementor2.png"
            alt=""
            className="absolute w-60 bottom-30 left-1/2 opacity-90"
          />
        </div>

      </div>


<div
  data-effect="patronus"
  className="pointer-events-none absolute z-50"
  style={{
    width: "100vw",
    height: "100vh",
    transformOrigin: "center center",
  }}
>
  <div
    data-patronus-glow
    className="absolute left-0 top-0 h-full w-full rounded-[50%] 
      bg-[radial-gradient(ellipse,rgba(100,190,255,0.24)_0%,rgba(40,130,255,0.12)_45%,transparent_75%)]
      blur-2xl"
  />

  <div
    data-patronus-ring
    className="absolute left-0 top-0 h-full w-full rounded-[50%]
      border-[3px] border-sky-200/70
      shadow-[0_0_30px_10px_rgba(80,170,255,0.35)]
    "
  />

  <div
    data-patronus-ring
    className="absolute left-[5%] top-[7%] h-[86%] w-[90%] rounded-[50%]
      border-2 border-blue-300/50
      shadow-[0_0_35px_rgba(80,150,255,0.3)]
    "
  />

  <div
    data-patronus-ring
    className="absolute left-[-8%] top-[-12%] h-[124%] w-[116%] rounded-[50%]
      border border-cyan-200/40
      shadow-[0_0_45px_rgba(70,160,255,0.25)]
    "
  />
</div>

<div className="pointer-events-none absolute inset-0 z-55">
  <Patronus />
</div>


      <div className="absolute inset-0 z-80">
  <button
    type="button"
    aria-label="Cast a spell"
    onClick={() => {
      wandTimelineRef.current?.restart();
      patronusTimelineRef.current?.restart();
      patronusStagTimelineRef.current
        ?.restart()
        .delay(1.5);

      if (!dementorsRepelledRef.current) {
        dementorsRepelledRef.current = true;
        dementorsRepelTimelineRef.current?.play(0);
      }
    }}
    className="absolute bottom-0 left-2/5 w-40 cursor-pointer bg-transparent rotate-180"
  >
    <img
      data-object="wand"
      src="/themes/magic/elements/forbidden-forest/wand.png"
      alt=""
      className="w-full"
    />
  </button>
</div>



      <div className="absolute inset-0 z-70">
        {/* Underground rocks */}
        <div className="absolute w-fit top-70 left-1/3">
            <h2>Projects and Works</h2>
        </div>

        <div className="absolute top-90 w-full">
          <SkillSection />
        </div>
      </div>
    </section>
  );
}
