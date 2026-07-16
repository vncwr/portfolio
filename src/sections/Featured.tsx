"use client";
import { motion, useInView } from "@/lib/gsap-motion";
import { useRef } from "react";

const featuredItems = [
  {
    label: "GitHub",
    desc: "Open Source",
    color: "text-purple-600 dark:text-purple-400",
  },
  {
    label: "Azure",
    desc: "Cloud Platform",
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    label: "AWS",
    desc: "Infrastructure",
    color: "text-orange-600 dark:text-orange-400",
  },
  {
    label: "React",
    desc: "Frontend",
    color: "text-cyan-600 dark:text-cyan-400",
  },
  {
    label: "Node.js",
    desc: "Backend",
    color: "text-green-600 dark:text-green-400",
  },
  {
    label: "TypeScript",
    desc: "Type Safety",
    color: "text-indigo-600 dark:text-indigo-400",
  },
];

export default function Featured() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="featured"
      className="section-spacing relative border-y border-border/30 bg-gradient-to-b from-transparent via-violet-50/20 to-transparent dark:via-violet-950/10"
      ref={ref}
    >
      <div className="content-max-width px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.2em] uppercase text-indigo-600 dark:text-indigo-400 mb-12 lg:mb-16 text-center">
            Technologies & Platforms
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.label}
                className="flex flex-col items-center justify-center text-center space-y-2 group"
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className={`text-2xl font-bold tracking-tight ${item.color} transition-colors duration-300`}>
                  {item.label}
                </div>
                <div className="text-xs text-muted-foreground">
                  {item.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
