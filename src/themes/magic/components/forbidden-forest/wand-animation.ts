import { gsap } from "gsap";

export function createWandAnimation(root: HTMLElement) {
  const wand = root.querySelector<HTMLElement>('[data-object="wand"]');

  if (!wand) return null;

  gsap.set(wand, {
    transformOrigin: "100% 0%",
    transformPerspective: 900,
  });

  const timeline = gsap.timeline({ paused: true });

  timeline
    .to(wand, {
      rotateX: 45,
      duration: 1.4,
      ease: "power2.out",
    })
    .to(wand, {
      rotateX: 0,
      rotateZ: -20,
      duration: 0.25,
    })
    .to(wand, {
      rotateZ: 5,
      duration: 0.18,
    })
    .to(wand, {
      rotateX: 45,
      rotateZ: 0,
      duration: 0.13,
      ease: "power4.in",
    })
    .to(wand, {
      rotateX: 0,
      rotateZ: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.5)",
    });

  return timeline;
}