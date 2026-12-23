"use client";
import { useRef, useState } from "react";
import { motion } from "@/lib/gsap-motion";
import RevealText from "@/components/RevealText";

const contactInfo = [
  {
    label: "Email",
    value: "contact@vincewarrenpradas.tech",
    href: "mailto:contact@vincewarrenpradas.tech",
  },
  {
    label: "Phone",
    value: "+639305971050",
    href: "tel:+639305971050",
  },
  {
    label: "Location",
    value: "Philippines",
    href: null,
  },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/vincepradas",
  },
  {
    label: "GitHub",
    href: "https://github.com/vncwr",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61584353618067",
  },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "power3.out" },
  viewport: { once: true, margin: "-80px" },
};

const fieldClass =
  "w-full border border-input bg-transparent px-4 py-3 text-sm transition-colors focus:border-foreground focus:outline-none";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    timeline: "",
    budget: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = `Project Consultation Request - ${formData.service}`;
    const emailBody = `Name: ${formData.name}
        Email: ${formData.email}
        Service Needed: ${formData.service}
        Timeline: ${formData.timeline}
        Budget Range: ${formData.budget}

        Message:
        ${formData.message}`;

    const mailtoLink = `mailto:contact@vincewarrenpradas.tech?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;

    setShowSuccess(true);

    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        service: "",
        timeline: "",
        budget: "",
        message: "",
      });
      setIsSubmitting(false);

      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    }, 1000);
  };

  const copyEmailDetails = () => {
    const subject = `Project Consultation Request - ${
      formData.service || "General"
    }`;
    const emailBody = `Name: ${formData.name || "[Your Name]"}
        Email: ${formData.email || "[Your Email]"}
        Service Needed: ${formData.service || "[Service Type]"}
        Timeline: ${formData.timeline || "[Timeline]"}
        Budget Range: ${formData.budget || "[Budget]"}

        Message:
        ${formData.message || "[Your message here]"}`;

    const emailDetails = `To: contact@vincewarrenpradas.tech
        Subject: ${subject}

        ${emailBody}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(emailDetails).then(() => {
        alert(
          "✅ Email details copied to clipboard!\n\nYou can paste this into any email client:\n- Gmail\n- Outlook\n- Yahoo Mail\n- Apple Mail\n- Any other email app"
        );
      });
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = emailDetails;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        alert(
          "Email details copied to clipboard!\n\nYou can paste this into any email client."
        );
      } catch (err) {
        alert(`Please copy this email template:\n\n${emailDetails}`);
      }
      document.body.removeChild(textArea);
    }
  };

  const openGmailCompose = () => {
    const subject = `Project Consultation Request - ${
      formData.service || "General"
    }`;
    const emailBody = `Name: ${formData.name || "[Your Name]"}
        Email: ${formData.email || "[Your Email]"}
        Service Needed: ${formData.service || "[Service Type]"}
        Timeline: ${formData.timeline || "[Timeline]"}
        Budget Range: ${formData.budget || "[Budget]"}

        Message:
        ${formData.message || "[Your message here]"}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=contact@vincewarrenpradas.tech&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(emailBody)}`;

    window.open(gmailUrl, "_blank");
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      {/* Success Message */}
      {showSuccess && (
        <div className="mono-label fixed top-20 left-1/2 z-50 -translate-x-1/2 bg-foreground px-6 py-4 text-background">
          Email client opened! If it didn&apos;t work, use the copy button
          below.
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.p className="mono-label text-muted-foreground" {...reveal}>
          ( 05 ) — Contact
        </motion.p>
        <RevealText className="font-display mt-6 max-w-4xl text-6xl sm:text-7xl md:text-8xl">
          Let's talk about your project.
        </RevealText>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Contact information */}
          <motion.div className="space-y-12" {...reveal}>
            <div>
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border py-4"
                >
                  <span className="mono-label text-muted-foreground">
                    {info.label}
                  </span>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-sm underline-offset-4 hover:underline"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <span className="text-sm">{info.value}</span>
                  )}
                </div>
              ))}
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-b border-border py-4">
                <span className="mono-label text-muted-foreground">
                  Availability
                </span>
                <span className="text-sm">
                  Open for new projects · replies within 24h
                </span>
              </div>
            </div>

            <div>
              <p className="mono-label text-muted-foreground">Elsewhere</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill btn-pill-outline"
                  >
                    {social.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div {...reveal}>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="mono-label mb-2 block text-muted-foreground">
                    Full name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={fieldClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mono-label mb-2 block text-muted-foreground">
                    Email address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={fieldClass}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="mono-label mb-2 block text-muted-foreground">
                    Service needed *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className={fieldClass}
                  >
                    <option value="">Select a service</option>
                    <option value="Frontend Development">
                      Frontend Development
                    </option>
                    <option value="Backend Development">
                      Backend Development
                    </option>
                    <option value="Full-Stack Development">
                      Full-Stack Development
                    </option>
                    <option value="Mobile App Development">
                      Mobile App Development
                    </option>
                    <option value="E-Commerce Development">
                      E-Commerce Development
                    </option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="API Development">API Development</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="mono-label mb-2 block text-muted-foreground">
                    Project timeline
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className={fieldClass}
                  >
                    <option value="">Select timeline</option>
                    <option value="ASAP">ASAP</option>
                    <option value="1-2 weeks">1-2 weeks</option>
                    <option value="1 month">1 month</option>
                    <option value="2-3 months">2-3 months</option>
                    <option value="3+ months">3+ months</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mono-label mb-2 block text-muted-foreground">
                  Budget range (optional)
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className={fieldClass}
                >
                  <option value="">Select budget range</option>
                  <option value="Let's discuss">Let&apos;s discuss</option>
                </select>
              </div>

              <div>
                <label className="mono-label mb-2 block text-muted-foreground">
                  Project details *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className={`${fieldClass} resize-none`}
                  placeholder="Tell me about your project, goals, and any specific requirements..."
                />
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-pill btn-pill-solid w-full disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? "Opening email..." : "Send message"}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={copyEmailDetails}
                    className="btn-pill btn-pill-outline"
                  >
                    Copy details
                  </button>

                  <button
                    type="button"
                    onClick={openGmailCompose}
                    className="btn-pill btn-pill-outline"
                  >
                    Open Gmail
                  </button>
                </div>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                Having trouble? You can also email directly at{" "}
                <a
                  href="mailto:contact@vincewarrenpradas.tech"
                  className="underline underline-offset-4"
                >
                  contact@vincewarrenpradas.tech
                </a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
