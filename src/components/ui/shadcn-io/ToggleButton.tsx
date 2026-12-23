"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export const ThemeToggleButton = ({ className }: { className?: string }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const handleClick = () => {
    const next = isDark ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={handleClick}
      className={cn(
        "relative h-9 w-16 shrink-0 cursor-pointer rounded-full border border-border transition-colors duration-300 hover:border-foreground",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[3px] top-[3px] h-7 w-7 rounded-full bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none",
          isDark && "translate-x-7"
        )}
      />
      <span className="absolute left-[3px] top-[3px] flex h-7 w-7 items-center justify-center">
        <Sun
          aria-hidden="true"
          size={14}
          className={cn("relative transition-colors duration-300", isDark ? "text-muted-foreground" : "text-background")}
        />
      </span>
      <span className="absolute right-[3px] top-[3px] flex h-7 w-7 items-center justify-center">
        <Moon
          aria-hidden="true"
          size={14}
          className={cn("relative transition-colors duration-300", isDark ? "text-background" : "text-muted-foreground")}
        />
      </span>
    </button>
  );
};
