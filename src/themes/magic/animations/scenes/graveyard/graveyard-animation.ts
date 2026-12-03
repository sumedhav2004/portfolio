import { gsap } from "@/src/lib/animations/gsap";

import type { NaginiState } from "../../../components/graveyard/nagini";

import {
  GRAVEYARD_CONFIG,
  getGraveyardRows,
  getGraveyardDistance,
} from "../../../components/graveyard/graveyard-config";

interface GraveyardAnimationOptions {
  section: HTMLElement;
  descent: HTMLElement;
  stage: HTMLElement;

  animationState: NaginiState;

  projectCount: number;
}

export function createGraveyardAnimation({
  section,
  descent,
  stage,
  animationState,
  projectCount,
}: GraveyardAnimationOptions) {
  const config = GRAVEYARD_CONFIG;

  const rows = getGraveyardRows(projectCount);

  const worldDistance =
    getGraveyardDistance(projectCount);

  const traversalScroll =
    rows * config.scrollPerRow;

  const pinnedScroll =
    config.transitionScroll +
    traversalScroll +
    config.exitScroll;

  animationState.progress = 0;
  animationState.worldReveal = 0;
  animationState.cameraZ = 0;

  // PHASE 1
  // Preserve our existing vertical descent.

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
      y: () =>
        -(descent.offsetHeight - stage.offsetHeight),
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
  // Perspective transformation and world traversal.

  const journeyTimeline = gsap.timeline({
    defaults: {
      ease: "none",
    },

    scrollTrigger: {
      trigger: descent,

      start: "bottom bottom",

      end: () =>
        `+=${stage.clientHeight * pinnedScroll}`,

      pin: section,
      pinSpacing: true,

      scrub: true,
      anticipatePin: 1,

      invalidateOnRefresh: true,
      markers: false,
    },
  });

  // Transform Nagini into perspective.
  journeyTimeline.fromTo(
    animationState,
    {
      progress: 0.5,
    },
    {
      progress: 0.68,
      duration: config.transitionScroll,
      immediateRender: false,
    },
    0
  );

  // Reveal the graveyard during transformation.
  journeyTimeline.fromTo(
    animationState,
    {
      worldReveal: 0,
    },
    {
      worldReveal: 1,
      duration: config.transitionScroll,
      immediateRender: false,
    },
    0
  );

  // PHASE 3
  // Travel through all project rows.

  journeyTimeline.addLabel("traversal");

  if (rows > 0) {
    journeyTimeline.to(
      animationState,
      {
        cameraZ: worldDistance,
        duration: traversalScroll,
      },
      "traversal"
    );

    journeyTimeline.to(
      animationState,
      {
        progress: 1,
        duration: traversalScroll,
      },
      "traversal"
    );
  }

  // PHASE 4
  // Reserve space for our eventual exit animation.

  journeyTimeline.to(
    {},
    {
      duration: config.exitScroll,
    }
  );

  return {
    descentTimeline,
    journeyTimeline,
  };
}