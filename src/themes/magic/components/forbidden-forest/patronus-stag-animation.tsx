import { gsap } from "gsap";

export function createPatronusStagAnimation(root: HTMLElement) {
  const patronus = root.querySelector<HTMLElement>(
    '[data-object="patronus"]'
  );

  const stag = root.querySelector<HTMLElement>(
    "[data-patronus-stag]"
  );

  const orb = root.querySelector<HTMLElement>(
    "[data-patronus-orb]"
  );

  const aura = root.querySelector<HTMLElement>(
    "[data-patronus-aura]"
  );

  if (!patronus || !stag || !orb || !aura) return null;

  // Initial hidden state
  gsap.set(patronus, {
    autoAlpha: 0,
  });

  gsap.set(stag, {
    autoAlpha: 0,
    scale: 0.65,
    filter: "blur(25px) brightness(3)",
    transformOrigin: "50% 50%",
  });

  gsap.set(orb, {
    autoAlpha: 0,
    scale: 0,
    transformOrigin: "50% 50%",
  });

  gsap.set(aura, {
    autoAlpha: 0,
    scale: 0.3,
  });

  const timeline = gsap.timeline({
    paused: true,
  });

  timeline

    // Phase 1: Birth of the light
    .set(patronus, {
      autoAlpha: 1,
    })

    .to(orb, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.8,
      ease: "power2.out",
    })

    // Phase 2: Light expands
    .to(orb, {
      scale: 3.5,
      duration: 1,
      ease: "power2.inOut",
    }, "materialize")

    .to(aura, {
      autoAlpha: 0.8,
      scale: 1,
      duration: 1.4,
      ease: "power2.out",
    }, "materialize")

    // Phase 3: Stag emerges from the light
    .to(stag, {
      autoAlpha: 1,
      scale: 1,
      filter: "blur(0px) brightness(1.2)",
      duration: 1.6,
      ease: "power2.out",
    }, "materialize+=0.2")

    .to(orb, {
      autoAlpha: 0,
      scale: 4.5,
      duration: 1.2,
      ease: "power2.out",
    }, "materialize+=0.4")

    // Phase 4: Subtle growth
    .to(stag, {
      scale: 1.08,
      filter: "blur(0px) brightness(1.5)",
      duration: 2,
      ease: "sine.inOut",
    }, "presence")

    .to(aura, {
      scale: 1.15,
      autoAlpha: 1,
      duration: 2,
      ease: "sine.inOut",
    }, "presence")

    // Phase 5: Dissipate into magical energy
    .to(stag, {
      autoAlpha: 0,
      scale: 1.14,
      filter: "blur(22px) brightness(2.5)",
      duration: 2,
      ease: "power2.inOut",
    }, "dissipate")

    .to(aura, {
      autoAlpha: 0,
      scale: 1.6,
      duration: 2,
      ease: "power2.out",
    }, "dissipate")

    // Completely hide the Patronus again
    .set(patronus, {
      autoAlpha: 0,
    });

  return timeline;
}