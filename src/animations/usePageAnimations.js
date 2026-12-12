
import { useLayoutEffect } from "react";
import gsap from "gsap";
import usePageAnimations from "./animations/usePageAnimations";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function usePageAnimations(page) {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // HERO TEXT REVEAL
      gsap.from(".hero-copy > *", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.16,
        ease: "power3.out",
        delay: 0.2,
      });

      // HERO IMAGE REVEAL
      gsap.from(".hero-visual", {
        clipPath: "inset(12% 0 0 0)",
        opacity: 0,
        scale: 0.96,
        duration: 1.4,
        ease: "power3.inOut",
        delay: 0.3,
      });

      // SCROLL REVEALS
      gsap.utils.toArray(
        ".intro-content, .materials-heading, .analysis-copy, .process-grid"
      ).forEach((element) => {
        gsap.from(element, {
          y: 55,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            once: true,
          },
        });
      });

      // MATERIAL CARD STAGGER
      gsap.from(".material-card", {
        y: 65,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".material-grid",
          start: "top 85%",
          once: true,
        },
      });

      // UPLOAD SECTION
      gsap.from(".analysis-workspace", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".analysis-workspace",
          start: "top 85%",
          once: true,
        },
      });

    });

    return () => ctx.revert();
  }, [page]);
}
