import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setMenuOpen(false);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-[1000] transition-all duration-500 ${
          scrolled ? "glass-strong" : "glass"
        } rounded-full px-4 py-3 md:px-8 md:py-4 flex items-center gap-4 md:gap-8 max-w-[calc(100vw-2rem)]`}
      >
        <a href="#" className="text-foreground font-grotesk font-bold text-sm md:text-lg tracking-tight" data-hover>
          ZENDIGITALZ
        </a>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium tracking-wide uppercase"
              data-hover
            >
              {link.label}
            </a>
          ))}
        </div>

        <MagneticButton className="glass px-3 py-1.5 md:px-5 md:py-2 rounded-full text-xs md:text-sm font-medium text-foreground hover:glow transition-shadow">
          <span className="hidden sm:inline">Start Project</span>
          <span className="sm:hidden">Start</span>
        </MagneticButton>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          data-hover
        >
          <div className="w-6 flex flex-col gap-1.5">
            <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }} className="block h-px bg-foreground w-full" />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className="block h-px bg-foreground w-full" />
            <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }} className="block h-px bg-foreground w-full" />
          </div>
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] glass-strong flex items-center justify-center"
          >
            <div className="flex flex-col gap-8 text-center">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-foreground text-4xl font-grotesk font-bold tracking-tight"
                  onClick={(e) => scrollToSection(e, link.href)}
                  data-hover
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
