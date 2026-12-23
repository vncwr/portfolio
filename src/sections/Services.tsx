"use client";
import { useEffect, useRef, useState, type ElementType } from "react";
import { motion } from "@/lib/gsap-motion";
import RevealText from "@/components/RevealText";
import { scrollToId } from "@/lib/smooth-scroll";

const services = [
  {
    id: 1,
    title: "Frontend Development",
    description:
      "Modern, responsive web applications with cutting-edge technologies",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    features: [
      "Responsive Design",
      "Performance Optimization",
      "SEO Optimization",
      "Modern UI/UX",
      "Cross-browser Compatibility",
    ],
    deliveryTime: "2-4 weeks",
  },
  {
    id: 2,
    title: "Backend Development",
    description: "Scalable server-side solutions and robust API development",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    features: [
      "RESTful API Development",
      "Database Design",
      "Authentication & Authorization",
      "Data Security",
      "Cloud Integration",
    ],
    deliveryTime: "3-5 weeks",
  },
  {
    id: 3,
    title: "Mobile App Development",
    description: "Cross-platform mobile applications for iOS and Android",
    technologies: ["React Native", "Expo", "Firebase", "Native APIs"],
    features: [
      "Cross-platform Development",
      "Native Performance",
      "Push Notifications",
      "Offline Functionality",
      "App Store Deployment",
    ],
    deliveryTime: "4-6 weeks",
  },
  {
    id: 4,
    title: "Full-Stack Development",
    description:
      "Complete web solutions from frontend to backend and deployment",
    technologies: ["MERN Stack", "Next.js", "TypeScript", "AWS"],
    features: [
      "End-to-end Development",
      "Database Management",
      "Cloud Deployment",
      "CI/CD Pipeline",
      "Maintenance & Support",
    ],
    deliveryTime: "6-8 weeks",
  },
  {
    id: 5,
    title: "E-Commerce Development",
    description: "Complete online store solutions with payment integration",
    technologies: ["Next.js", "Stripe", "PayPal", "Inventory Management"],
    features: [
      "Payment Gateway Integration",
      "Inventory Management",
      "Order Tracking",
      "Admin Dashboard",
      "Mobile Responsive",
    ],
    deliveryTime: "5-7 weeks",
  },
  {
    id: 6,
    title: "API Development",
    description: "Custom REST APIs and third-party service integrations",
    technologies: ["Node.js", "Express", "MongoDB", "MySQL"],
    features: [
      "Custom API Development",
      "Third-party Integrations",
      "API Documentation",
      "Rate Limiting",
      "Monitoring & Analytics",
    ],
    deliveryTime: "2-3 weeks",
  },
  {
    id: 7,
    title: "UI/UX Design",
    description: "Modern and intuitive user interface and experience design",
    technologies: ["Figma", "Adobe XD", "Tailwind", "Framer Motion"],
    features: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Usability Testing",
    ],
    deliveryTime: "2-3 weeks",
  },
  {
    id: 8,
    title: "Analytics Integration",
    description:
      "Data tracking and analytics implementation for better insights",
    technologies: ["Google Analytics", "Custom Analytics", "Dashboards"],
    features: [
      "User Tracking",
      "Conversion Analytics",
      "Custom Dashboards",
      "A/B Testing",
      "Performance Metrics",
    ],
    deliveryTime: "1-2 weeks",
  },
  {
    id: 9,
    title: "Security Implementation",
    description: "Comprehensive security solutions for web applications",
    technologies: ["JWT", "OAuth", "SSL", "Encryption"],
    features: [
      "Authentication Systems",
      "Data Encryption",
      "Security Audits",
      "Vulnerability Assessment",
      "Compliance Standards",
    ],
    deliveryTime: "2-3 weeks",
  },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "power3.out" },
  viewport: { once: true, margin: "-80px" },
};

const scrollToContact = () => {
  scrollToId("contact");
};

const MotionCard = motion.div as ElementType;

export default function Services() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 639px)").matches
  );
  const slideCounterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const servicesPerPage = 4;

  const totalPages = Math.ceil(services.length / servicesPerPage);
  const startIndex = (currentPage - 1) * servicesPerPage;
  const currentServices = services.slice(
    startIndex,
    startIndex + servicesPerPage
  );

  return (
    <section id="services" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.p className="mono-label text-muted-foreground" {...reveal}>
          ( 04 ) — Services
        </motion.p>
        <RevealText className="font-display mt-6 max-w-3xl text-5xl sm:text-6xl md:text-7xl">
          What I can build for you.
        </RevealText>
        <motion.p
          className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          {...reveal}
        >
          From concept to deployment — comprehensive development services to
          bring your digital ideas to life with modern technologies and best
          practices.
        </motion.p>

        <div
          className="scrollbar-hide -mx-4 mt-16 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4"
          onScroll={(event) => {
            const track = event.currentTarget;
            const max = track.scrollWidth - track.clientWidth;
            if (max > 0) {
              const slide = Math.round((track.scrollLeft / max) * (services.length - 1)); if (slideCounterRef.current) slideCounterRef.current.textContent = String(slide + 1);
            }
          }}
        >
          {(isMobile ? services : currentServices).map((service, index) => (
            <MotionCard
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                ease: "power3.out",
                delay: index * 0.08,
              }}
              viewport={{ once: true, margin: isMobile ? "0px" : "-60px" }}
              className="flex w-[85%] shrink-0 snap-start flex-col border border-border p-6 sm:h-full sm:w-auto transition-colors duration-300 hover:border-foreground"
            >
              <p className="mono-label text-muted-foreground">
                {service.deliveryTime}
              </p>
              <h3 className="font-display mt-4 text-2xl">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>

              <ul className="mt-6 flex-grow">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="border-t border-border py-2.5 text-sm text-muted-foreground"
                  >
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mono-label mt-6 flex flex-wrap gap-x-2 gap-y-1 text-muted-foreground">
                {service.technologies.slice(0, 3).map((tech, i) => (
                  <span key={tech} className="flex items-center gap-x-2">
                    {i > 0 && <span aria-hidden="true">·</span>}
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={scrollToContact}
                className="btn-pill btn-pill-solid mt-6 w-full"
              >
                Get started
              </button>
            </MotionCard>
          ))}
        </div>

        <p className="mono-label mt-4 text-center text-muted-foreground sm:hidden">
          Swipe &middot; <span ref={slideCounterRef}>1</span> / {services.length}
        </p>

        {/* Pagination */}
        <div className="hidden sm:block">
        <motion.div
          className="mono-label mt-12 flex flex-wrap items-center justify-center gap-4"
          {...reveal}
        >
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="border border-border px-4 py-2 transition-colors hover:border-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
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
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="border border-border px-4 py-2 transition-colors hover:border-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </motion.div>

        </div>

        {/* CTA */}
        <motion.div
          className="mt-24 border-t border-border pt-16 text-center"
          {...reveal}
        >
          <h3 className="font-display mx-auto max-w-2xl text-4xl sm:text-5xl">
            Ready to start your project?
          </h3>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground">
            Let&apos;s discuss your requirements and create something amazing
            together.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={scrollToContact}
              className="btn-pill btn-pill-solid"
            >
              Get free consultation
            </button>
            <button
              type="button"
              onClick={() => scrollToId("projects")}
              className="btn-pill btn-pill-outline"
            >
              View projects
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
