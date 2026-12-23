"use client";
import { PINNED, useGithubRepos } from "@/lib/github";
import { motion } from "@/lib/gsap-motion";
import { useCallback, useMemo, useRef, useState } from "react";
import RevealText from "@/components/RevealText";
import LatestWorks from "@/components/LatestWorks";

const curatedProjects = [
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
    title: "Savince: Savings Tracker APP",
    description:
      "Savince is an ultimate savings app designed to help you achieve your financial goals, built with Appwrite and AWS S3 for storage.",
    tech: ["React Native", "Appwrite", "AWS S3", "Nativewind"],
    status: "Completed",
    url: "https://apkpure.com/p/com.savings.manager",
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
    title: "Simple Blog Website",
    description: "My first project with node.js and mongodb",
    tech: ["Node.js", "Express.js", "MongoDB", "EJS"],
    status: "Completed",
    url: "https://write-em.vercel.app",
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
  const repos = useGithubRepos();

  // Pinned repos lead. The newest five already appear in LatestWorks above.
  const projectCards = useMemo(() => {
    const all = repos ?? [];
    const pinned = PINNED.flatMap((name) =>
      all.filter((repo) => repo.full_name === name)
    );
    const others = all.slice(5).filter((repo) => !pinned.includes(repo));
    const toCard = (repo: (typeof all)[number], status: string) => ({
      title: repo.name,
      description: repo.description ?? "Source code available on GitHub.",
      tech: [repo.language, ...(repo.topics ?? []).slice(0, 4)].filter(
        (t): t is string => Boolean(t)
      ),
      status,
      url: repo.homepage || repo.html_url,
    });

    return [
      ...pinned.map((repo) => toCard(repo, "Pinned")),
      ...curatedProjects,
      ...others.map((repo) => toCard(repo, "GitHub")),
    ];
  }, [repos]);

  const { totalPages, currentProjects, startIndex } = useMemo(() => {
    const computedTotalPages = Math.ceil(projectCards.length / projectsPerPage);
    const start = (currentPage - 1) * projectsPerPage;

    return {
      totalPages: computedTotalPages,
      currentProjects: projectCards.slice(start, start + projectsPerPage),
      startIndex: start,
    };
  }, [currentPage, projectsPerPage, projectCards]);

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
            Recent work.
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
                className={`group flex h-full cursor-pointer flex-col pt-5 ${
                  project.status === "Pinned"
                    ? "border-t-2 border-foreground"
                    : "border-t border-border"
                }`}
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
