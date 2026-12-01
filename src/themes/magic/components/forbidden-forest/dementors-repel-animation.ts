import { gsap } from "gsap";

export function createDementorsRepelAnimation(
  root: HTMLElement
) {
  const dementor1 = root.querySelector<HTMLElement>(
    '[data-dementor="dementor1"]'
  );

  const dementor2 = root.querySelector<HTMLElement>(
    '[data-dementor="dementor2"]'
  );

  const dementor3 = root.querySelector<HTMLElement>(
    '[data-dementor="dementor3"]'
  );

  const dementor4 = root.querySelector<HTMLElement>(
    '[data-dementor="dementor4"]'
  );

  if (!dementor1 || !dementor2 || !dementor3 || !dementor4) {
    return null;
  }

  const dementors = [
    dementor1,
    dementor2,
    dementor3,
    dementor4,
  ];

  const timeline = gsap.timeline({
    paused: true,
  });

  // Wait for the Patronus to begin materializing
  timeline.addLabel("repel", 2.3);

  // Dementor 1 — upper left
  timeline.to(
    dementor1,
    {
      x: () => -root.clientWidth * 0.22,
      y: -80,
      duration: 2.5,
      ease: "power2.inOut",
      overwrite: "auto",
    },
    "repel"
  );

  // Dementor 2 — lower left
  timeline.to(
    dementor2,
    {
      x: () => -root.clientWidth * 0.08,
      y: 40,
      duration: 2.8,
      ease: "power2.inOut",
      overwrite: "auto",
    },
    "repel+=0.15"
  );

  // Dementor 3 — upper right
  timeline.to(
    dementor3,
    {
      x: () => root.clientWidth * 0.18,
      y: -100,
      duration: 2.6,
      ease: "power2.inOut",
      overwrite: "auto",
    },
    "repel+=0.1"
  );

  // Dementor 4 — lower right
  timeline.to(
    dementor4,
    {
      x: () => root.clientWidth * 0.38,
      y: 50,
      duration: 2.8,
      ease: "power2.inOut",
      overwrite: "auto",
    },
    "repel+=0.25"
  );

  // Dissipate while drifting towards the edges
  timeline.to(
    dementors,
    {
      autoAlpha: 0,
      filter: "blur(25px)",
      duration: 2,
      stagger: 0.15,
      ease: "sine.inOut",
      overwrite: "auto",
    },
    "repel+=1.2"
  );

  return timeline;
}