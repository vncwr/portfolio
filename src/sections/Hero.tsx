"use client";

import { useGithubRepos } from "@/lib/github";
import { motion } from "@/lib/gsap-motion";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "@/components/RevealText";
import { scrollToId } from "@/lib/smooth-scroll";
import portrait from "@/assets/imgs/hero-portrait.png";

gsap.registerPlugin(ScrollTrigger);

const ribbonItems = [
  "Full-stack",
  "Web apps",
  "Mobile apps",
  "Cloud APIs",
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "power3.out", delay },
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const repos = useGithubRepos();
  const languageCount = new Set(repos?.map((r) => r.language).filter(Boolean)).size;
  const bottomStats = [
    ...(repos ? [`${repos.length} public repos`, `${languageCount} languages on GitHub`] : []),
    "24h typical reply window",
  ];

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
      className="relative flex min-h-svh flex-col items-center justify-center px-4 pt-24 max-lg:pt-16 pb-24 text-center sm:px-6 lg:px-8"
    >
      <div
        ref={innerRef}
        className="mx-auto grid w-full max-w-6xl items-center gap-12 max-lg:relative max-lg:-top-4 max-lg:gap-0 lg:grid-cols-[1.25fr_0.75fr]"
      >
        <div className="relative z-10 flex min-w-0 flex-col items-center lg:items-start lg:text-left">
          <motion.div
            className="mono-label flex flex-wrap items-center justify-center gap-x-2 text-muted-foreground max-sm:text-[0.6875rem]! lg:justify-start"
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
            className="font-display mt-8 max-sm:mt-4 max-w-3xl text-[8.5vw] sm:text-7xl md:text-8xl lg:text-7xl xl:text-[5.25rem]"
          >
            Full-stack developer who builds with care and delivers.
          </RevealText>

          <motion.p
            className="mt-6 max-sm:mt-4 max-w-xl text-[0.8125rem] leading-relaxed sm:mt-8 text-muted-foreground sm:text-lg"
            {...fadeUp(0.35)}
          >
            Hi, I&apos;m Vince Pradas — a full-stack developer shipping web and
            mobile products end to end, with care for motion, architecture, and
            the tiny details that make software feel premium.
          </motion.p>

          <motion.div
            className="mt-10 max-sm:mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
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
              download="Vince-Warren-Pradas-Resume.pdf"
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

        <motion.div className="relative flex justify-center max-lg:order-first max-lg:-mb-12 lg:justify-end" {...fadeUp(0.3)}>
          <span aria-hidden="true" className="font-display pointer-events-none absolute inset-x-0 top-4 select-none text-center text-[32vw] leading-none text-foreground/10 lg:hidden">
            VINCE
          </span>
          <img
            src={portrait}
            alt="Illustration of Vince Pradas with arms crossed"
            width={864}
            height={1152}
            className="relative h-auto w-full max-w-[210px] select-none [mask-image:linear-gradient(to_bottom,black_85%,transparent)] max-lg:[mask-image:linear-gradient(to_bottom,black_55%,transparent_88%)] sm:max-w-sm lg:max-w-md dark:drop-shadow-[0_0_24px_rgba(255,255,255,0.15)]"
            draggable={false}
          />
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
