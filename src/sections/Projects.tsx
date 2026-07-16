"use client";
import { motion } from "@/lib/gsap-motion";
import { useCallback, useMemo, useRef, useState } from "react";
import RevealText from "@/components/RevealText";
import LatestWorks from "@/components/LatestWorks";

const projectCards = [
  {
    title: "Nemsu E-Learning Environment API",
    description:
      "North Eastern Mindanao State University E-Learning Enviroment Server",
    tech: ["Node.js", "TypeScript", "Express.js", "SQLite", "Azure", "Namecheap DNS"],
    status: "In Progress",
    url: "https://github.com/1vxw/nemsuee-server",
  },
  {
    title: "Nemsu E-Learning Environment Frontend",
    description:
      "North Eastern Mindanao State University E-Learning Enviroment Frontend",
    tech: ["React", "TypeScript", "Tailwind v4", "Vite", "Azure", "Namecheap DNS"],
    status: "In Progress",
    url: "https://github.com/1vxw/nemsuee-client",
  },
  {
    title: "Sandra's: Mobile Only E-Commerce Platform",
    description: "Full-stack e-commerce platform with React and Tailwind v4.",
    tech: ["ReactJS", "Tailwind v4", "Azure", "Namecheap DNS"],
    status: "Completed",
    url: "https://shop-sandras.vercel.app/",
  },
  {
    title: "Sandra's REST API",
    description: "The official RESTful API for Sandra's deployed on Azure.",
    tech: ["MongoDB", "Express.js", "Node.js", "Azure", "Multer", "AWS S3", "Namecheap DNS"],
    status: "Completed",
    url: "https://ecom-sandras-g6abfyg2azbqekf8.southeastasia-01.azurewebsites.net/api/products",
  },
  {
    title: "SmartQuiz Android APP",
    description:
      "AI-powered quiz generation app with GPT integration (Gemini).",
    tech: ["React Native", "Tailwind", "Expo"],
    status: "Completed",
    url: "https://expo.dev/accounts/vince691/projects/ai-quizgen-app/builds/abe41d25-dae3-4c71-a177-3bd98526fada",
  },
  {
    title: "SmartQuiz REST API",
    description:
      "The official RESTful API for SmartQuiz android application deployed on Azure.",
    tech: ["MongoDB", "Express.js", "Azure", "Google Gemini", "Namecheap DNS"],
    status: "Completed",
    url: "https://quiz-gen-be-c5bmh0azcycyg8gz.southeastasia-01.azurewebsites.net/quizzes",
  },
  {
    title: "Madrid Government Website API",
    description: "A RESTful API for Madrid's Government Website",
    tech: ["SQLite", "Express.js", "Azure", "TypeScript"],
    status: "In Progess",
    url: "https://github.com/1vxw/madridsds_gov_website_api",
  },
  {
    title: "Savince: Savings Tracker APP",
    description:
      "Savince is an ultimate savings app designed to help you achieve your financial goals, built with Appwrite and AWS S3 for storage.",
    tech: ["React Native", "Appwrite", "AWS S3", "Nativewind"],
    status: "Completed",
    url: "https://apkpure.com/p/com.savings.manager",
  },
  {
    title: "AI OCR Desktop Overlay",
    description:
      "A desktop application that lets you take a screenshot, extract questions from the image using OCR, and get instant AI-generated answers using Google Gemini. Built with Electron, Tesseract.js, and Google GenAI.",
    tech: ["Google Gemini", "Electron", "Tesseract.js", "Google GenAI"],
    status: "In Progress",
    url: "https://github.com/1vxw/AI_OCR_DESKTOPAPP",
  },
  {
    title: "Facebook Messenger AI Chatbot",
    description:
      "This project was forked from another repository. I modified it to fit my needs because internet access is a big problem for me at school. Since I spend a lot of time on Messenger, I thought it would be convenient if I could do most of my work there, especially since sending messages on Messenger is free.",
    tech: ["Node.js", "JavaScript", "SQLite", "Azure", "Google Cloud Console APIs", "Namecheap DNS"],
    status: "In Progress",
    url: "https://vance.api-vincepradas.site",
  },
  {
    title: "Card Wars Kingdom Reversed Engineered Server",
    description:
      "A reversed-engineered server for Card Wars Kingdom, designed for version 1.0.17 but it should also work with 1.19.1 available here: https://github.com/shishkabob27/CardWarsKingdom.",
    tech: ["Python", "JavaScript", "SQLite", "Azure App Services", "Namecheap DNS"],
    status: "In Progress",
    url: "https://github.com/1vxw/cardwars-kingdom-custom-server",
  },
  {
    title: "Dating Site REST API",
    description:
      "A RESTful API for a dating platform, enabling user authentication, profile management, and messaging functionalities.",
    tech: ["Node.js", "Express.js", "MongoDB", "Multer", "Socket.io"],
    status: "In Progress",
    url: "https://github.com/1vxw/datingsite-backend",
  },
  {
    title: "Manga Reading Platform",
    description:
      "An API for accessing a vast repository of manga data freely. Manga Hook is designed to streamline the process of retrieving manga information, offering features such as search, fetching all manga, fetching a single manga, retrieving manga chapters, and obtaining images from a specific chapter.",
    tech: ["Node.js", "Express.js", "TypeScript"],
    status: "Completed",
    url: "https://github.com/1vxw/mangaweb",
  },
  {
    title: "Simple Blog Website",
    description: "My first project with node.js and mongodb",
    tech: ["Node.js", "Express.js", "MongoDB", "EJS"],
    status: "Completed",
    url: "https://write-em.vercel.app",
  },
  {
    title: "CSWEEK HACKATHON PROJECT",
    description:
      "An E-Commerce platform designed to address SDG #2: Zero Hunger, which placed 2nd in VSU's Computer Science Week.",
    tech: ["MongoDB", "Express.js", "Node.js", "Azure", "Multer", "AWS S3"],
    status: "Completed",
    url: "https://github.com/1vxw/csweekhackathon",
  },
  {
    title: "My Website Portfolio",
    description: "A portfolio of my web projects and development work.",
    tech: ["Next.js", "TypeScript", "Tailwind v4", "Vercel", "Animation Libraries"],
    status: "Completed",
    url: "https://github.com/1vxw/csweekhackathon",
  },
  {
    title: "E-commerce Admin Web Panel",
    description: "An admin page for an ecommerce website using react (front-end)",
    tech: ["JavaSctipt", "TypeScript", "CSS", "SCSS"],
    status: "Completed",
    url: "https://github.com/1vxw/EcommerceWeb-Admin",
  },
  {
    title: "MY GITHUB ACCOUNT",
    description:
      "A collection of my projects, featuring scripts for automation and other tools.",
    tech: ["Github"],
    status: "Github",
    url: "https://github.com/1vxw",
  },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "power3.out" },
  viewport: { once: true, margin: "-80px" },
};

export default function Project() {
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  const { totalPages, currentProjects, startIndex } = useMemo(() => {
    const computedTotalPages = Math.ceil(projectCards.length / projectsPerPage);
    const start = (currentPage - 1) * projectsPerPage;

    return {
      totalPages: computedTotalPages,
      currentProjects: projectCards.slice(start, start + projectsPerPage),
      startIndex: start,
    };
  }, [currentPage, projectsPerPage]);

  const paginationPages = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages]
  );

  const handleCardClick = useCallback((url: string) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    cardsContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div ref={cardsContainerRef} className="scroll-mt-24">
          <motion.p className="mono-label text-muted-foreground" {...reveal}>
            ( 02 ) — Work
          </motion.p>
          <RevealText className="font-display mt-6 max-w-3xl text-5xl sm:text-6xl md:text-7xl">
            Latest deliveries.
          </RevealText>
          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            {...reveal}
          >
            Work spanning web development, mobile apps, and emerging
            technologies.
          </motion.p>

          <LatestWorks />

          <motion.p
            className="mono-label mt-20 text-muted-foreground"
            {...reveal}
          >
            Selected projects
          </motion.p>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {currentProjects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: "power3.out",
                  delay: (index % 3) * 0.08,
                }}
                viewport={{ once: true, margin: "-60px" }}
                onClick={() => handleCardClick(project.url!)}
                className="group flex h-full cursor-pointer flex-col border-t border-border pt-5"
              >
                <div className="mono-label flex items-center justify-between text-muted-foreground">
                  <span>{String(startIndex + index + 1).padStart(2, "0")}</span>
                  <span>{project.status}</span>
                </div>

                <h3 className="font-display mt-5 text-2xl transition-opacity duration-200 group-hover:opacity-70 sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-3 line-clamp-3 flex-grow text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mono-label mt-6 flex flex-wrap gap-x-2 gap-y-1 text-muted-foreground">
                  {project.tech.slice(0, 4).map((tech, i) => (
                    <span key={tech} className="flex items-center gap-x-2">
                      {i > 0 && <span aria-hidden="true">·</span>}
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="mono-label mt-5 inline-flex items-center gap-2 underline-offset-4 group-hover:underline">
                  View project <span aria-hidden="true">↗</span>
                </span>
              </motion.article>
            ))}
          </div>

          {totalPages > 1 && (
            <motion.div
              className="mono-label mt-16 flex flex-wrap items-center justify-center gap-4"
              {...reveal}
            >
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="border border-border px-4 py-2 transition-colors hover:border-foreground disabled:cursor-not-allowed disabled:opacity-40"
              >
                Prev
              </button>

              <div className="flex gap-2">
                {paginationPages.map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-2 transition-colors ${
                      currentPage === page
                        ? "bg-foreground text-background"
                        : "border border-border hover:border-foreground"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="border border-border px-4 py-2 transition-colors hover:border-foreground disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

              <span className="text-muted-foreground">
                {currentPage} / {totalPages} · {projectCards.length} projects
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
