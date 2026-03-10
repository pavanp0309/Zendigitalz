import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* theme palette options including special backgrounds */
const themes = [
  { id: "obsidian", label: "Obsidian Black", attr: "" },
  { id: "midnight", label: "Midnight Blue", attr: "midnight" },
  { id: "emerald", label: "Emerald Night", attr: "emerald" },
  { id: "graphite", label: "Graphite Grey", attr: "graphite" },
  { id: "ivory", label: "Warm Ivory", attr: "ivory" },
  { id: "deep-gradient", label: "Deep Gradient Mode", attr: "deep-gradient" },
  { id: "aurora", label: "Subtle Aurora Mode", attr: "aurora" },
];

/* accents extended */
const accents = [
  { id: "blue", label: "Neon Blue", color: "217 100% 60%" },
  { id: "silver", label: "Liquid Silver", color: "0 0% 75%" },
  { id: "violet", label: "Soft Violet", color: "270 80% 65%" },
  { id: "pink", label: "Hyper Pink", color: "330 100% 60%" },
  { id: "lime", label: "Acid Lime", color: "80 100% 50%" },
  { id: "gold", label: "Gold Luxe", color: "50 70% 60%" },
  { id: "crimson", label: "Crimson Authority", color: "0 78% 55%" },
];

/* surface styles */
const surfaces = [
  { id: "flat", label: "Flat Minimal" },
  { id: "glass", label: "Glass Luxury" },
  { id: "elevated", label: "Soft Elevated" },
  { id: "gradient", label: "Gradient Accented" },
];

/* cursor variants */
const cursors = [
  { id: "dot", label: "Minimal Dot" },
  { id: "magnetic", label: "Magnetic Circle" },
  { id: "invert", label: "Inverted Hover" },
  { id: "glow", label: "Subtle Glow" },
];

const ThemeEngine = () => {
  const [open, setOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(() => localStorage.getItem("theme") || "obsidian");
  const [currentAccent, setCurrentAccent] = useState(() => localStorage.getItem("accent") || "blue");
  const [currentSurface, setCurrentSurface] = useState(() => localStorage.getItem("surface") || "flat");
  const [currentCursor, setCurrentCursor] = useState(() => localStorage.getItem("cursor") || "dot");
  const [animatedGradient, setAnimatedGradient] = useState(() => localStorage.getItem("animatedGradient") || "none");

  useEffect(() => {
    const t = themes.find((th) => th.id === currentTheme);
    if (t) {
      if (t.attr) {
        document.documentElement.setAttribute("data-theme", t.attr);
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
    }
    // some themes include gradient animation by default
    if (currentTheme === "deep-gradient" || currentTheme === "aurora") {
      const gradientVal =
        currentTheme === "deep-gradient"
          ? "linear-gradient(135deg, hsl(var(--accent)/0.4), hsl(var(--background-secondary)/0.4))"
          : "linear-gradient(120deg, hsl(270 60% 40% / 0.3), hsl(180 60% 40% / 0.3), hsl(340 60% 40% / 0.3))";
      setAnimatedGradient(gradientVal);
    } else {
      setAnimatedGradient("none");
    }
    localStorage.setItem("theme", currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", currentAccent);
    localStorage.setItem("accent", currentAccent);
  }, [currentAccent]);

  useEffect(() => {
    document.documentElement.setAttribute("data-surface", currentSurface);
    localStorage.setItem("surface", currentSurface);
  }, [currentSurface]);

  useEffect(() => {
    document.documentElement.setAttribute("data-cursor", currentCursor);
    localStorage.setItem("cursor", currentCursor);
  }, [currentCursor]);

  useEffect(() => {
    document.documentElement.style.setProperty("--animated-gradient", animatedGradient);
    localStorage.setItem("animatedGradient", animatedGradient);
  }, [animatedGradient]);

  return (
    <>
      <motion.button
        className="fixed bottom-6 right-6 z-[1000] glass-strong w-12 h-12 rounded-full flex items-center justify-center"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        data-hover
      >
        <div className="w-5 h-5 rounded-full bg-accent" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-20 right-6 z-[1000] glass-strong rounded-2xl p-6 w-72 max-h-[80vh] overflow-y-auto"
          >
            <p className="text-foreground text-xs font-grotesk uppercase tracking-widest mb-2">Background</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setCurrentTheme(t.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                    currentTheme === t.id
                      ? "bg-accent text-accent-foreground"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                  data-hover
                >
                  {t.label}
                </button>
              ))}
            </div>

            <p className="text-foreground text-xs font-grotesk uppercase tracking-widest mb-2">Accent</p>
            <div className="flex gap-3 mb-4">
              {accents.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setCurrentAccent(a.id)}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    currentAccent === a.id ? "scale-125 ring-2 ring-foreground ring-offset-2 ring-offset-background" : ""
                  }`}
                  style={{ background: `hsl(${a.color})` }}
                  data-hover
                />
              ))}
            </div>

            <p className="text-foreground text-xs font-grotesk uppercase tracking-widest mb-2">Surface</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {surfaces.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSurface(s.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                    currentSurface === s.id
                      ? "bg-accent text-accent-foreground"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                  data-hover
                >
                  {s.label}
                </button>
              ))}
            </div>

            <p className="text-foreground text-xs font-grotesk uppercase tracking-widest mb-2">Cursor</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {cursors.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCurrentCursor(c.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                    currentCursor === c.id
                      ? "bg-accent text-accent-foreground"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                  data-hover
                >
                  {c.label}
                </button>
              ))}
            </div>

            <p className="text-foreground text-xs font-grotesk uppercase tracking-widest mb-2">Extras</p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setAnimatedGradient(animatedGradient === "none" ? "linear-gradient(135deg, hsl(var(--accent)/0.3), hsl(var(--background-secondary)/0.3))" : "none")}
                className="px-3 py-1.5 rounded-full text-xs glass text-muted-foreground hover:text-foreground"
              >
                {animatedGradient === "none" ? "Enable Animated Gradient" : "Disable Animated Gradient"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ThemeEngine;
