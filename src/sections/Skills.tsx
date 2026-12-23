"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "@/lib/gsap-motion";
import {
  FaReact,
  FaMobile,
  FaDatabase,
  FaServer,
  FaPalette,
  FaCloud,
  FaTerminal,
  FaBox,
  FaAws,
  FaRobot,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiFigma,
  SiGit,
  SiGithub,
  SiPostman,
  SiNpm,
  SiYarn,
  SiApple,
  SiClaude,
  SiGooglegemini,
} from "react-icons/si";
import { VscAzure, VscVscode } from "react-icons/vsc";
import { RiOpenaiFill } from "react-icons/ri";
import RevealText from "@/components/RevealText";

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: FaReact,
    description: "Modern web interfaces and user experiences",
    technologies: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: FaServer,
    description: "Server-side logic and API development",
    technologies: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: SiNodedotjs },
    ],
  },
  {
    id: "ai",
    title: "AI & Agents",
    icon: FaRobot,
    description: "LLM integrations and agent-assisted development",
    technologies: [
      { name: "Claude", icon: SiClaude },
      { name: "ChatGPT", icon: RiOpenaiFill },
      { name: "Gemini API", icon: SiGooglegemini },
      { name: "AI Agents", icon: FaRobot },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: FaMobile,
    description: "Cross-platform and native mobile applications",
    technologies: [
      { name: "React Native", icon: FaReact },
      { name: "iOS", icon: SiApple },
      { name: "Android", icon: FaMobile },
    ],
  },
  {
    id: "database",
    title: "Database & Storage",
    icon: FaDatabase,
    description: "Data management and storage solutions",
    technologies: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: FaCloud,
    description: "Infrastructure, deployment, and scalability",
    technologies: [
      { name: "AWS", icon: FaAws },
      { name: "Azure", icon: VscAzure },
    ],
  },
  {
    id: "design",
    title: "UI/UX Design",
    icon: FaPalette,
    description: "Design systems and user experience",
    technologies: [
      { name: "Figma", icon: SiFigma },
      { name: "Photoshop", icon: FaPalette },
      { name: "Illustrator", icon: FaPalette },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    icon: FaTerminal,
    description: "Development environment and productivity tools",
    technologies: [
      { name: "VS Code", icon: VscVscode },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
    ],
  },
  {
    id: "package",
    title: "Package Managers",
    icon: FaBox,
    description: "Dependency management systems",
    technologies: [
      { name: "npm", icon: SiNpm },
      { name: "Yarn", icon: SiYarn },
    ],
  },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "power3.out" },
  viewport: { once: true, margin: "-80px" },
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeAutoPlayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInViewport = useInView(sectionRef, {
    margin: "-15% 0px -15% 0px",
  });

  const activeCategoryData = skillCategories.find(
    (cat) => cat.id === activeCategory
  );
  const activeIndex = skillCategories.findIndex(
    (cat) => cat.id === activeCategory
  );

  useEffect(() => {
    if (isAutoPlaying && isInViewport && !prefersReducedMotion) {
      autoPlayRef.current = setInterval(() => {
        setActiveCategory((current) => {
          const currentIndex = skillCategories.findIndex(
            (cat) => cat.id === current
          );
          const nextIndex = (currentIndex + 1) % skillCategories.length;
          return skillCategories[nextIndex].id;
        });
      }, 4500);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, isInViewport, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (resumeAutoPlayRef.current) {
        clearTimeout(resumeAutoPlayRef.current);
      }
    };
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    setIsAutoPlaying(false);

    if (resumeAutoPlayRef.current) {
      clearTimeout(resumeAutoPlayRef.current);
    }

    resumeAutoPlayRef.current = setTimeout(() => {
      setIsAutoPlaying(true);
    }, 10000);
  };

  return (
    <section id="skills" ref={sectionRef} className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.p className="mono-label text-muted-foreground" {...reveal}>
          ( 03 ) — Skills
        </motion.p>
        <RevealText className="font-display mt-6 max-w-3xl text-5xl sm:text-6xl md:text-7xl">
          Technologies & tools.
        </RevealText>

        <div className="mt-16 flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Category list */}
          <motion.div className="lg:w-2/5" {...reveal}>
            <div className="flex gap-x-6 overflow-x-auto pb-4 scrollbar-hide lg:flex-col lg:gap-x-0 lg:overflow-visible lg:pb-0">
              {skillCategories.map((category, index) => {
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.id)}
                    className={`group flex flex-shrink-0 items-baseline gap-4 border-b border-border py-4 text-left transition-opacity duration-300 lg:flex-shrink ${
                      isActive ? "opacity-100" : "opacity-45 hover:opacity-100"
                    }`}
                  >
                    <span className="mono-label text-muted-foreground">
                      0{index + 1}
                    </span>
                    <span className="font-display whitespace-nowrap text-xl sm:text-2xl">
                      {category.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Active category detail */}
          <motion.div className="lg:w-3/5" {...reveal}>
            <div className="border border-border p-6 sm:p-8">
              {activeCategoryData && (
                <motion.div
                  className="space-y-8"
                  key={activeCategoryData.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div>
                    <p className="mono-label text-muted-foreground">
                      0{activeIndex + 1} — {activeCategoryData.title}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {activeCategoryData.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3 md:grid-cols-4">
                    {activeCategoryData.technologies.map((tech, index) => {
                      const TechIconComponent = tech.icon;
                      return (
                        <motion.div
                          key={tech.name}
                          className="flex flex-col items-center gap-3 bg-background p-5"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.04 }}
                        >
                          <TechIconComponent size={26} />
                          <span className="mono-label text-center">
                            {tech.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Progress dots */}
            <div className="mt-5 flex justify-center gap-4">
              {skillCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  aria-label={category.title}
                  className={`relative h-[5px] w-[5px] rounded-full before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] transition-all duration-300 ${
                    activeCategory === category.id
                      ? "scale-125 bg-foreground"
                      : "bg-border hover:bg-foreground/50"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
