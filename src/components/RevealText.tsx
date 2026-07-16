"use client";

import {
  Fragment,
  createElement,
  useLayoutEffect,
  useMemo,
  useRef,
  type ElementType,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealTextProps = {
  children: string;
  as?: ElementType;
  className?: string;
  /** Extra delay (s) before the reveal starts once in view. */
  delay?: number;
};

/**
 * Masked word-by-word reveal: each word slides up out of an
 * overflow-hidden clip when the element scrolls into view.
 */
export default function RevealText({
  children,
  as = "h2",
  className,
  delay = 0,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  const words = useMemo(() => children.split(" "), [children]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = el.querySelectorAll<HTMLElement>("[data-reveal-word]");
    if (!targets.length) return;

    gsap.set(targets, { yPercent: 115 });

    const tween = gsap.to(targets, {
      yPercent: 0,
      duration: 1,
      ease: "power4.out",
      stagger: 0.05,
      delay,
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [children, delay]);

  return createElement(
    as,
    { ref, className },
    words.map((word, i) => (
      <Fragment key={`${word}-${i}`}>
        <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top">
          <span data-reveal-word className="inline-block will-change-transform">
            {word}
          </span>
        </span>
        {i < words.length - 1 ? " " : null}
      </Fragment>
    ))
  );
}
