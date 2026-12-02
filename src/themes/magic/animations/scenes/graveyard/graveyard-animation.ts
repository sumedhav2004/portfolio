import { gsap } from "@/src/lib/animations/gsap";

import type { NaginiState } from "../../../components/graveyard/nagini";

interface GraveyardAnimationOptions {
  section: HTMLElement;
  descent: HTMLElement;
  stage: HTMLElement;
  animationState: NaginiState;
}

export function createGraveyardAnimation({
  section,
  descent,
  stage,
  animationState,
}: GraveyardAnimationOptions) {
  animationState.progress = 0;

  // PHASE 1
  // Extended vertical descent.
  const descentTimeline = gsap.timeline({
    defaults: {
      ease: "none",
    },

    scrollTrigger: {
      trigger: descent,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  descentTimeline.fromTo(
    stage,
    {
      y: () => -(descent.offsetHeight - stage.offsetHeight),
    },
    {
      y: 0,
      duration: 1,
    },
    0
  );

  descentTimeline.fromTo(
    animationState,
    {
      progress: 0,
    },
    {
      progress: 0.5,
      duration: 1,
    },
    0
  );

  // PHASE 2
  // Perspective transformation and graveyard journey.
  const journeyTimeline = gsap.timeline({
    defaults: {
      ease: "none",
    },

    scrollTrigger: {
      trigger: descent,

      start: "bottom bottom",
      end: "+=450%",

      pin: section,
      pinSpacing: true,

      scrub: true,
      anticipatePin: 1,

      invalidateOnRefresh: true,
      markers: false,
    },
  });

  journeyTimeline.fromTo(
    animationState,
    {
      progress: 0.5,
    },
    {
      progress: 1,
      duration: 1,
      immediateRender: false,
    }
  );

  return {
    descentTimeline,
    journeyTimeline,
  };
}