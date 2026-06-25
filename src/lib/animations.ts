export const revealDefaults = {
  duration: 0.8,
  ease: "power3.out",
  start: "top 85%",
  stagger: 0.1,
};

export function getRevealVars(
  direction: string | undefined,
  isMobile = false,
): gsap.TweenVars {
  const distance = isMobile ? 20 : 32;
  const base: gsap.TweenVars = { autoAlpha: 0 };

  switch (direction) {
    case "left":
      return { ...base, x: -distance };
    case "right":
      return { ...base, x: distance };
    case "down":
      return { ...base, y: -distance };
    case "scale":
      return { ...base, scale: 0.96, y: isMobile ? 10 : 16 };
    case "up":
    default:
      return { ...base, y: distance };
  }
}
