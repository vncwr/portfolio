"use client";
import { motion } from "@/lib/gsap-motion";
import RevealText from "@/components/RevealText";

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/vincepradas" },
  { label: "GitHub", href: "https://github.com/vncwr" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61584353618067" },
  {
    label: "Email",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=contact@vincewarrenpradas.tech",
  },
];

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "power3.out" },
  viewport: { once: true, margin: "-60px" },
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Closing CTA */}
        <motion.div className="text-center" {...reveal}>
          <RevealText className="font-display mx-auto max-w-3xl text-6xl sm:text-7xl md:text-8xl">
            Build your next project with me.
          </RevealText>
          <a href="#contact" className="btn-pill btn-pill-solid mt-10">
            Start a conversation
          </a>
        </motion.div>

        {/* Links */}
        <motion.div
          className="mt-24 flex flex-col gap-10 border-t border-border pt-10 md:flex-row md:items-start md:justify-between"
          {...reveal}
        >
          <div className="max-w-sm">
            <p className="mono-label">Vince Pradas</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Full-stack developer shipping web and mobile products end to
              end — from frontend detail to backend infrastructure.
            </p>
          </div>

          <nav className="flex flex-col gap-2">
            <p className="mono-label text-muted-foreground">Menu</p>
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mono-label opacity-70 transition-opacity hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <nav className="flex flex-col gap-2">
            <p className="mono-label text-muted-foreground">Elsewhere</p>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label opacity-70 transition-opacity hover:opacity-100"
              >
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </motion.div>

        {/* Bottom bar */}
        <div className="mono-label mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Vince Pradas. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="transition-colors hover:text-foreground"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
