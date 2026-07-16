"use client";

import { motion } from "@/lib/gsap-motion";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "@/components/RevealText";
import { scrollToId } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

const ribbonItems = [
  "Full-stack",
  "Web apps",
  "Mobile apps",
  "Cloud APIs",
];

const bottomStats = [
  "12+ products shipped",
  "6 stacks in rotation",
  "24h typical reply window",
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "power3.out", delay },
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  // Depth parallax: hero content drifts up and fades as you scroll past it.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.to(inner, {
      yPercent: -14,
      opacity: 0.25,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const scrollToContact = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    scrollToId("contact");
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-16 text-center sm:px-6"
    >
      <div ref={innerRef} className="flex w-full flex-col items-center">
      <motion.div
        className="mono-label flex flex-wrap items-center justify-center gap-x-2 text-muted-foreground"
        {...fadeUp(0.05)}
      >
        {ribbonItems.map((item, i) => (
          <span key={item} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">·</span>}
            {item}
          </span>
        ))}
      </motion.div>

      <RevealText
        as="h1"
        delay={0.15}
        className="font-display mx-auto mt-8 max-w-5xl text-[13.5vw] sm:text-7xl md:text-8xl lg:text-[6.5rem]"
      >
        Full-stack developer for teams that can't afford to miss.
      </RevealText>

      <motion.p
        className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        {...fadeUp(0.35)}
      >
        Hi, I&apos;m Vince Pradas — a full-stack developer shipping web and
        mobile products end to end, with care for motion, architecture, and
        the tiny details that make software feel premium.
      </motion.p>

      <motion.div
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
        {...fadeUp(0.5)}
      >
        <button
          type="button"
          onClick={scrollToContact}
          className="btn-pill btn-pill-solid group"
        >
          Start a conversation
          <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <a
          href="/docs/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill btn-pill-outline"
        >
          Download CV
        </a>
        <a
          href="https://github.com/vncwr"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill btn-pill-outline"
        >
          <FaGithub />
          GitHub
        </a>
      </motion.div>
      </div>

      <motion.div
        className="mono-label absolute bottom-8 left-0 right-0 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 text-muted-foreground"
        {...fadeUp(0.65)}
      >
        {bottomStats.map((stat, i) => (
          <span key={stat} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">·</span>}
            {stat}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
