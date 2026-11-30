
import gsap from "gsap";

export function createDementorAnimation(root: HTMLElement) {
  const dementors = [
    root.querySelector<HTMLElement>('[data-dementor="dementor1"]'),
    root.querySelector<HTMLElement>('[data-dementor="dementor2"]'),
    root.querySelector<HTMLElement>('[data-dementor="dementor3"]'),
    root.querySelector<HTMLElement>('[data-dementor="dementor4"]'),
  ];

  if (dementors.some((d) => !d)) return () => {};

  const ctx = gsap.context(() => {

    dementors.forEach((dementor, index) => {
      if (!dementor) return;

      // Give every Dementor its own movement personality
      const random = (min: number, max: number) =>
        gsap.utils.random(min, max);

      const approachDuration = random(35, 55);

      // Initial state
      gsap.set(dementor, {
        transformOrigin: "50% 50%",
        scale: 1,
        force3D: true,
      });

      // 1. Slow approach towards the viewer
      gsap.to(dementor, {
        scale: random(1.15, 1.3),
        duration: approachDuration,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      // 2. Organic floating movement
      function drift() {
        gsap.to(dementor, {
          x: random(-45, 45),
          y: random(-65, 65),
          duration: random(5, 10),
          ease: "sine.inOut",
          onComplete: drift,
        });
      }

      // 3. Subtle robe-like swaying
      function sway() {
        gsap.to(dementor, {
          rotation: random(-5, 5),
          duration: random(4, 8),
          ease: "sine.inOut",
          onComplete: sway,
        });
      }

      // Different starting times
      gsap.delayedCall(index * 1.3, drift);
      gsap.delayedCall(index * 0.8, sway);
    });

  }, root);

  return () => ctx.revert();
}
