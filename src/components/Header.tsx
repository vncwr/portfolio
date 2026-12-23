"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ThemeToggleButton } from "./ui/shadcn-io/ToggleButton";
import { scrollToId } from "@/lib/smooth-scroll";
import { useTheme } from "next-themes";
import mlogo from "@/assets/imgs/mlogo.png";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const lastScrollYRef = useRef(0);
  const tickingRef = useRef(false);
  const menuOpenRef = useRef(false);
  const { resolvedTheme } = useTheme();

  const navItems = useMemo(
    () => [
      { href: "#about", label: "About" },
      { href: "#projects", label: "Projects" },
      { href: "#skills", label: "Skills" },
      { href: "#services", label: "Services" },
    ],
    []
  );

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!resolvedTheme) return;
    const img = new Image();
    img.src = mlogo;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      if (resolvedTheme === "dark") {
        ctx.filter = "invert(1)";
      }
      ctx.drawImage(img, 0, 0);
      const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (link) {
        link.href = canvas.toDataURL("image/png");
      }
    };
  }, [resolvedTheme]);

  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const shouldHide =
          currentScrollY > lastScrollYRef.current && currentScrollY > 100;

        setHidden((prev) => {
          if (prev === shouldHide) return prev;
          return shouldHide;
        });

        if (menuOpenRef.current && shouldHide) {
          setMenuOpen(false);
        }

        lastScrollYRef.current = currentScrollY;
        tickingRef.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuOpen &&
        event.target &&
        !(event.target as Element).closest("header")
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        threshold: [0.25, 0.5, 0.75],
        rootMargin: "-18% 0px -18% 0px",
      }
    );

    navItems.forEach((item) => {
      const target = document.querySelector(item.href);
      if (target) {
        observer.observe(target);
      }
    });

    return () => observer.disconnect();
  }, [navItems]);

  const scrollToSection = (href: string) => {
    scrollToId(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-transform duration-500 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex w-full items-center justify-between bg-background/55 bg-[radial-gradient(var(--dot-color)_1px,transparent_1px)] bg-[length:5px_5px] px-4 py-3 backdrop-blur-xl sm:px-6">

          <a
            href="#hero"
            aria-label="Back to top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#hero");
            }}
            className="shrink-0 cursor-pointer"
          >
            <img
              className="h-9 w-9 transition-[filter] duration-300"
              src={mlogo}
              alt="Logo"
              style={{ filter: resolvedTheme === "dark" ? "invert(1)" : "none" }}
            />
          </a>


        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const sectionId = item.href.replace("#", "");
            const active = sectionId === activeSection;

            return (
              <button
                key={item.href}
                type="button"
                onClick={() => scrollToSection(item.href)}
                className={`mono-label transition-opacity duration-200 ${
                  active ? "opacity-100 underline underline-offset-4" : "opacity-55 hover:opacity-100"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="btn-pill btn-pill-solid !px-4 !py-2 max-md:!hidden"
          >
            Start a conversation
          </button>
          <ThemeToggleButton />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
            className={`relative h-9 w-9 shrink-0 cursor-pointer rounded-full border transition-colors duration-300 md:hidden ${
              menuOpen
                ? "border-foreground bg-foreground text-background"
                : "border-border text-foreground hover:border-foreground"
            }`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              aria-hidden="true"
              className={`absolute left-1/2 top-1/2 h-[1.5px] w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                menuOpen ? "rotate-45" : "-mt-[3px]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-1/2 top-1/2 h-[1.5px] w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                menuOpen ? "-rotate-45" : "mt-[3px]"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          menuOpen
            ? "max-h-screen translate-y-0 opacity-100"
            : "max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <nav className="w-full border-t border-border bg-background/80 backdrop-blur-xl">
          <div className="space-y-1 px-5 py-6">
            {[...navItems, { href: "#contact", label: "Contact" }].map(
              (item, index) => {
                const active = activeSection === item.href.replace("#", "");

                return (
                  <div
                    key={item.href}
                    className={`transform transition-all duration-300 ${
                      menuOpen
                        ? "translate-x-0 opacity-100"
                        : "translate-x-4 opacity-0"
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setTimeout(() => scrollToSection(item.href), 150);
                      }}
                      className={`mono-label block w-full py-3 text-right transition-opacity duration-200 ${
                        active ? "opacity-100 underline underline-offset-4" : "opacity-55 hover:opacity-100"
                      }`}
                    >
                      {item.label}
                    </a>
                  </div>
                );
              }
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
