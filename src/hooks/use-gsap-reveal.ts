"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getRevealVars, revealDefaults } from "@/lib/animations";

function getStaggerTargets(group: HTMLElement) {
  const cards = Array.from(group.querySelectorAll<HTMLElement>("[data-card]"));

  if (cards.length > 0) {
    return cards;
  }

  return Array.from(group.children).filter(
    (child): child is HTMLElement => child instanceof HTMLElement,
  );
}

export function useGSAPReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const revealSelectors = [
        "[data-site-logo]",
        "[data-hero-image]",
        "[data-hero-logo]",
        "[data-hero-reveal]",
        "[data-hero-actions]",
        "[data-hero-stat]",
        "[data-reveal]",
        "[data-image-reveal]",
        "[data-card]",
      ].join(",");

      if (reduceMotion.matches) {
        gsap.set(revealSelectors, { autoAlpha: 1, clearProps: "transform" });
        return;
      }

      const isMobile = mobileQuery.matches;

      gsap.from("[data-site-logo]", {
        autoAlpha: 0,
        y: -8,
        duration: 0.55,
        ease: "power3.out",
      });

      const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.85 },
      });

      heroTimeline
        .from("[data-hero-image]", {
          autoAlpha: isMobile ? 0.75 : 0,
          scale: isMobile ? 1.06 : 1.04,
          duration: isMobile ? 1 : 1.15,
          ease: "power3.out",
        })
        .from("[data-hero-logo]", { autoAlpha: 0, y: 14 })
        .from(
          "[data-hero-reveal]",
          { autoAlpha: 0, y: isMobile ? 22 : 30, stagger: 0.12 },
          "-=0.4",
        )
        .from(
          "[data-hero-actions]",
          { autoAlpha: 0, y: 20, scale: 0.98, stagger: 0.1 },
          "-=0.42",
        )
        .from(
          "[data-hero-stat]",
          { autoAlpha: 0, y: 18, stagger: 0.08 },
          "-=0.35",
        );

      if (!isMobile) {
        gsap.to("[data-hero-image]", {
          yPercent: 3,
          scale: 1.025,
          ease: "none",
          scrollTrigger: {
            trigger: "#inicio",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.utils
        .toArray<HTMLElement>("[data-reveal]:not([data-image-reveal])")
        .forEach((element) => {
          gsap.from(element, {
            ...getRevealVars(element.dataset.reveal, isMobile),
            duration: revealDefaults.duration,
            ease: revealDefaults.ease,
            scrollTrigger: {
              trigger: element,
              start: revealDefaults.start,
              once: true,
            },
          });
        });

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((element) => {
        gsap.from(element, {
          ...getRevealVars(element.dataset.reveal ?? "right", isMobile),
          scale: 0.985,
          duration: 0.9,
          ease: revealDefaults.ease,
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger], [data-card-group]").forEach(
        (group) => {
          const targets = getStaggerTargets(group);

          if (targets.length === 0) {
            return;
          }

          gsap.from(targets, {
            autoAlpha: 0,
            y: isMobile ? 18 : 24,
            duration: 0.7,
            stagger: group.hasAttribute("data-stagger")
              ? revealDefaults.stagger
              : 0.08,
            ease: revealDefaults.ease,
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              once: true,
            },
          });
        },
      );

      if (!isMobile) {
        gsap.utils.toArray<HTMLElement>("[data-parallax-image]").forEach((element) => {
          gsap.to(element, {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: element.parentElement ?? element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      }
    });

    return () => ctx.revert();
  }, []);
}
