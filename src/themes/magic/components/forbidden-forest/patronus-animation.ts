
import { gsap } from "gsap";

export function createPatronusAnimation(root: HTMLElement) {
  const wand = root.querySelector<HTMLElement>('[data-object="wand"]');
  const effect = root.querySelector<HTMLElement>(
    '[data-effect="patronus"]'
  );

  if (!wand || !effect) return null;

  const rings = Array.from(
    effect.querySelectorAll<HTMLElement>("[data-patronus-ring]")
  );

  const glow = effect.querySelector<HTMLElement>(
    "[data-patronus-glow]"
  );

  if (!glow || rings.length !== 3) return null;

  gsap.set(effect, { autoAlpha: 0 });

  gsap.set(rings, {
    scale: 0.02,
    autoAlpha: 0,
  });

  gsap.set(glow, {
    scale: 0.05,
    autoAlpha: 0,
  });

  const timeline = gsap.timeline({
    paused: true,
    onStart: () => {
      const rootRect = root.getBoundingClientRect();
      const wandRect = wand.getBoundingClientRect();

      // The wand image is vertically oriented, with its tip at the top.
      const tipX = wandRect.left + wandRect.width / 2;
      const tipY = wandRect.top;

      gsap.set(effect, {
        left: tipX - rootRect.left,
        top: tipY - rootRect.top,
        xPercent: -50,
        yPercent: -50,
      });
    },
  });

  timeline
    .set(effect, { autoAlpha: 1 })

    // Initial burst at the wand tip.
    .to(glow, {
      scale: 0.4,
      autoAlpha: 1,
      duration: 0.35,
      ease: "power2.out",
    })

    // Expanding waves.
    .to(rings[0], {
      scale: 1,
      autoAlpha: 0.8,
      duration: 2,
      ease: "power1.out",
    }, 0)

    .to(rings[1], {
      scale: 1,
      autoAlpha: 0.6,
      duration: 2.3,
      ease: "power1.out",
    }, 0.25)

    .to(rings[2], {
      scale: 1,
      autoAlpha: 0.4,
      duration: 2.6,
      ease: "power1.out",
    }, 0.5)

    // Pulsating magical light.
    .to(glow, {
      scale: 0.8,
      autoAlpha: 0.3,
      duration: 0.7,
      ease: "sine.inOut",
    }, 0.5)

    .to(glow, {
      scale: 1,
      autoAlpha: 0.95,
      duration: 0.8,
      ease: "sine.inOut",
    }, 1.2)

    .to(glow, {
      scale: 1.2,
      autoAlpha: 0.35,
      duration: 0.8,
      ease: "sine.inOut",
    }, 2)

    .to(glow, {
      scale: 1.35,
      autoAlpha: 0.85,
      duration: 0.8,
      ease: "sine.inOut",
    }, 2.8)

    // Let the magic dissipate.
    .to(effect, {
      autoAlpha: 0,
      duration: 0.9,
      ease: "power2.out",
    }, 3.7);

  return timeline;
}
