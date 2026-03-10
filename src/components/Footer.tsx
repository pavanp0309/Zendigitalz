import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import ScrollReveal from "./ScrollReveal";

const serviceLinks = [
  "Digital Strategy",
  "Brand Systems",
  "Web Engineering",
  "Performance Marketing",
  "AI & Automation",
  "Conversion Optimization",
];

const companyLinks = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Portfolio", href: "#work" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Twitter / X", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "Instagram", href: "#" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed successfully.", { description: "You'll hear from us soon." });
    setEmail("");
  };

  return (
    <footer className="relative pt-16 pb-8 px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      <div className="glass rounded-2xl p-6 md:p-12 lg:p-16 border border-white/[0.1]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 lg:gap-8 pb-8 border-b border-white/[0.1]">
          {/* Column 1 — Company */}
          <ScrollReveal>
            <div>
              <h3 className="text-foreground font-grotesk font-bold text-xl tracking-tight mb-4">ZENDIGITALZ</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Engineering digital authority for visionary brands.
              </p>
              <p className="text-muted-foreground/50 text-xs font-grotesk">
                © {new Date().getFullYear()} Zendigitalz. All rights reserved.
              </p>
            </div>
          </ScrollReveal>

          {/* Column 2 — Services */}
          <ScrollReveal delay={0.1}>
            <div>
              <h4 className="text-foreground font-grotesk font-semibold text-sm uppercase tracking-widest mb-5">Services</h4>
              <ul className="space-y-3">
                {serviceLinks.map((s) => (
                  <li key={s}>
                    <a
                      href="#services"
                      onClick={(e) => scrollToSection(e, "#services")}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors relative group font-medium"
                      data-hover
                    >
                      {s}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-accent group-hover:w-full transition-all duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Column 3 — Company nav */}
          <ScrollReveal delay={0.2}>
            <div>
              <h4 className="text-foreground font-grotesk font-semibold text-sm uppercase tracking-widest mb-5">Company</h4>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors relative group font-medium"
                      data-hover
                    >
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-accent group-hover:w-full transition-all duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Column 4 — Connect */}
          <ScrollReveal delay={0.3}>
            <div>
              <h4 className="text-foreground font-grotesk font-semibold text-sm uppercase tracking-widest mb-5">Connect</h4>
              <div className="flex flex-wrap gap-3 mb-6">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="text-muted-foreground hover:text-foreground text-xs uppercase tracking-widest transition-colors font-medium relative group"
                    data-hover
                  >
                    {s.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full glass rounded-full px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent/40 transition-shadow bg-transparent"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-accent text-accent-foreground rounded-full px-4 py-1.5 text-xs font-grotesk font-semibold hover:glow transition-shadow"
                  data-hover
                >
                  →
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Scroll to top with enhanced styling */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, boxShadow: "0 0 20px -5px hsl(var(--accent) / 0.4)" }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 glass w-10 h-10 rounded-full flex items-center justify-center text-foreground hover:text-accent transition-colors text-sm font-bold"
        data-hover
      >
        ↑
      </motion.button>
    </footer>
  );
};

export default Footer;
