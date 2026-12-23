"use client";
import { useLayoutEffect, useRef } from "react";
import { motion } from "@/lib/gsap-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiGit,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import LogoLoop from "@/components/LogoLoop";
import RevealText from "@/components/RevealText";
import { scrollToId } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

const techLogos = [
  {
    node: <SiReact className="w-10 h-10" />,
    title: "React",
    href: "https://react.dev",
  },
  {
    node: <SiNextdotjs className="w-10 h-10" />,
    title: "Next.js",
    href: "https://nextjs.org",
  },
  {
    node: <SiTypescript className="w-10 h-10" />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <SiTailwindcss className="w-10 h-10" />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  {
    node: <SiNodedotjs className="w-10 h-10" />,
    title: "Node.js",
    href: "https://nodejs.org",
  },
  {
    node: <SiMongodb className="w-10 h-10" />,
    title: "MongoDB",
    href: "https://www.mongodb.com",
  },
  {
    node: <SiExpress className="w-10 h-10" />,
    title: "Express",
    href: "https://expressjs.com",
  },
  {
    node: <FaAws className="w-10 h-10" />,
    title: "AWS",
    href: "https://aws.amazon.com",
  },
  {
    node: <SiGit className="w-10 h-10" />,
    title: "Git",
    href: "https://git-scm.com",
  },
];

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "Express",
  "AWS S3",
  "Git",
  "REST API",
];

/* --- Halftone card artwork (incredibles.dev style) --- */

const PINKS = ["#f472b6", "#f78fc4", "#f9a8d4", "#fbc3de", "#fcd9e9", "#fde9f2"];

function Halftone({ id }: { id: string }) {
  return (
    <defs>
      <pattern
        id={id}
        width="7"
        height="7"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="1.2" cy="1.2" r="1" fill="currentColor" opacity="0.14" />
      </pattern>
    </defs>
  );
}

function StepsArt() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
      <Halftone id="ht-steps" />
      <rect width="260" height="260" fill="url(#ht-steps)" />
      {PINKS.map((color, i) => (
        <rect
          key={color}
          data-art
          x={18 + i * 30}
          y={18 + i * 30}
          width="76"
          height="76"
          fill={color}
        />
      ))}
    </svg>
  );
}

function DiamondArt() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
      <Halftone id="ht-diamond" />
      <rect width="260" height="260" fill="url(#ht-diamond)" />
      {PINKS.map((color, i) => {
        const size = 200 - i * 32;
        return (
          <rect
            key={color}
            data-art
            x={130 - size / 2}
            y={130 - size / 2}
            width={size}
            height={size}
            fill={color}
            transform="rotate(45 130 130)"
          />
        );
      })}
    </svg>
  );
}

function RingsArt() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
      <Halftone id="ht-rings" />
      <rect width="260" height="260" fill="url(#ht-rings)" />
      {PINKS.map((color, i) => (
        <circle
          key={color}
          data-art
          cx="130"
          cy="130"
          r={110 - i * 18}
          fill={color}
        />
      ))}
    </svg>
  );
}

function BarsArt() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
      <Halftone id="ht-bars" />
      <rect width="260" height="260" fill="url(#ht-bars)" />
      {PINKS.slice(0, 5).map((color, i) => (
        <rect
          key={color}
          data-art
          x={22 + i * 45}
          y={230 - (i + 1) * 40}
          width="34"
          height={(i + 1) * 40}
          fill={color}
        />
      ))}
    </svg>
  );
}

const principles = [
  {
    title: "Start to Finish",
    desc: "From the first wireframe to deployment and DNS, I carry projects end to end without hand-offs or delays.",
    Art: StepsArt,
  },
  {
    title: "Performance",
    desc: "Optimized, efficient builds. Fast first paint, smooth motion, and no wasted kilobytes.",
    Art: BarsArt,
  },
  {
    title: "Quality",
    desc: "Clean, maintainable code with an architecture that stays understandable as the product grows.",
    Art: RingsArt,
  },
  {
    title: "Scalability",
    desc: "Future-proof design — databases, APIs, and cloud infrastructure that survive real traffic.",
    Art: DiamondArt,
  },
];

/* Mini cards that fan out in the "See for yourself" panel */
const miniProjects = [
  { name: "Cropsight", x: -120, y: -70, r: -12 },
  { name: "TrimFlow", x: 110, y: -95, r: 9 },
  { name: "ExplorerAI", x: -100, y: 55, r: 7 },
  { name: "backwyn", x: 130, y: 20, r: -8 },
  { name: "Knitz", x: 0, y: 115, r: 14 },
  { name: "anymator", x: 120, y: 125, r: -6 },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "power3.out" },
  viewport: { once: true, margin: "-80px" },
};

export default function About() {
  const scatterRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  // Deck depth: as each card arrives, the cards underneath scale down,
  // slide up, and mute — like incredibles.dev's stacking deck.
  useLayoutEffect(() => {
    const root = stackRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wraps = Array.from(
      root.querySelectorAll<HTMLElement>("[data-stack-wrap]")
    );

    const ctx = gsap.context(() => {
      // Pinned headline reacts to the deck: slowly recedes as cards pile up.
      if (deckRef.current && headRef.current) {
        gsap.fromTo(
          headRef.current,
          { scale: 1, opacity: 1, yPercent: 0 },
          {
            scale: 0.88,
            opacity: 0.35,
            yPercent: -6,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: deckRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      // Halftone artwork pops in shape-by-shape as each card arrives.
      wraps.forEach((wrap) => {
        const shapes = wrap.querySelectorAll<SVGElement>("[data-art]");
        if (!shapes.length) return;

        gsap.fromTo(
          shapes,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.01,
            stagger: 0.14,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top 70%",
              once: true,
            },
          }
        );
      });

      wraps.forEach((wrap, j) => {
        for (let i = 0; i < j; i++) {
          const depth = j - i;
          const coveredCard = wraps[i].querySelector("[data-stack-card]");
          if (!coveredCard) continue;

          gsap.to(coveredCard, {
            scale: 1 - depth * 0.05,
            y: depth * -30,
            filter: "grayscale(1)",
            opacity: 0.9,
            transformOrigin: "center top",
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          });
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const panel = scatterRef.current;
    if (!panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = panel.querySelectorAll<HTMLElement>("[data-scatter]");

    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        const target = miniProjects[i];
        gsap.fromTo(
          card,
          { x: 0, y: 0, rotation: 0 },
          {
            x: target.x,
            y: target.y,
            rotation: target.r,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 85%",
              end: "bottom 30%",
              scrub: 1,
            },
          }
        );
      });
    }, panel);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" aria-label="About" className="relative pt-28 md:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.p className="mono-label text-muted-foreground" {...reveal}>
          ( 01 ) — About
        </motion.p>
        <motion.p
          className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          {...reveal}
        >
          I step in on projects where execution matters — from e-commerce
          platforms and university systems to mobile apps and AI-powered
          tools.
        </motion.p>
      </div>

      {/* Pinned headline with cards stacking over it */}
      <div ref={deckRef} className="relative">
        <div className="sticky top-0 z-0 flex h-screen items-center justify-center px-4">
          <div ref={headRef} className="will-change-transform">
            <RevealText className="font-display max-w-4xl text-center text-5xl sm:text-7xl md:text-8xl">
              A dev you can count on.
            </RevealText>
          </div>
        </div>

        <div ref={stackRef} className="relative z-10">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              data-stack-wrap
              className="sticky top-0 flex h-screen items-center justify-center px-4"
              style={{ paddingTop: `${index * 26}px` }}
            >
              <div
                data-stack-card
                className="w-full max-w-sm rounded-2xl bg-popover p-5 shadow-[0_24px_80px_rgba(0,0,0,0.14)] sm:p-6"
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl text-foreground">
                  <principle.Art />
                </div>
                <h3 className="font-display mt-6 text-3xl">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {principle.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* See for yourself / quote split panel */}
      <div className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div
            ref={scatterRef}
            className="relative flex min-h-[26rem] flex-col justify-between overflow-hidden border border-border p-8 sm:p-10"
          >
            <RevealText as="h3" className="font-display text-4xl sm:text-5xl">
              See for yourself.
            </RevealText>

            {/* fanning mini cards */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {miniProjects.map((project) => (
                <span
                  key={project.name}
                  data-scatter
                  className="mono-label absolute border border-border bg-popover px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.10)]"
                >
                  {project.name}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToId("projects")}
              className="btn-pill btn-pill-solid relative z-10 self-start"
            >
              Browse the work
            </button>
          </div>

          <div className="invert-panel relative flex min-h-[26rem] items-center overflow-hidden p-8 sm:p-12">
            <div>
              <span className="font-display text-5xl leading-none" aria-hidden="true">
                &ldquo;
              </span>
              <RevealText
                as="p"
                className="font-display text-3xl sm:text-4xl md:text-5xl"
              >
                Fast to ship, hard to break, easy to grow.
              </RevealText>
              <p className="mono-label mt-8 opacity-70">
                — The philosophy behind every build
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Everyday stack */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div className="mt-24" {...reveal}>
          <p className="mono-label text-muted-foreground">Everyday stack</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="mono-label border border-border px-3 py-1.5 transition-colors duration-200 hover:border-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div className="mt-20 pb-8" {...reveal}>
        <p className="mono-label mb-8 text-center text-muted-foreground">
          Technologies I work with
        </p>
        <LogoLoop
          logos={techLogos}
          speed={110}
          direction="left"
          logoHeight={40}
          gap={48}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="var(--background)"
          ariaLabel="Technology stack"
        />
      </motion.div>
    </section>
  );
}
