import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import MagneticButton from "./MagneticButton";

import heroObject from "@/assets/hero-object.jpg";
import heroObject1 from "@/assets/hero-object-1.jpg";
import heroObject2 from "@/assets/hero-object-2.jpg";

const slides = [
  {
    overline: "01 — Strategy Systems",
    headline: ["We Engineer", "Digital Authority"],
    description:
      "Systematic frameworks that transform ambition into measurable digital dominance.",
    cta: "Secure Your Growth",
    image: heroObject,
  },
  {
    overline: "02 — Digital Engineering",
    headline: ["Precision Built", "Platforms"],
    description:
      "Performance-obsessed architecture engineered for long-term scale.",
    cta: "Unlock Exclusive Access",
    image: heroObject1,
  },
  {
    overline: "03 — Brand Architecture",
    headline: ["Crafting", "Iconic Identities"],
    description:
      "Brand systems designed to command attention and define categories.",
    cta: "Scale With Precision",
    image: heroObject2,
  },
];

const AUTOPLAY = 6000;

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const timer = useRef<ReturnType<typeof setInterval>>();

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(next, AUTOPLAY);
    return () => clearInterval(timer.current);
  }, [current, paused, next]);

  const slide = slides[current];

  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 400], [0, -60]);

  return (
    <section
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          style={{ y: imageY }}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={slide.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-[center_30%] md:object-center opacity-60 md:opacity-90"
          />

          {/* overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/30 to-background/80 md:from-background/60" />

          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent md:via-background/60" />
        </motion.div>
      </AnimatePresence>

      {/* glow */}
      <div className="absolute top-1/3 left-1/3 w-[200px] h-[200px] md:w-[500px] md:h-[500px] rounded-full bg-accent/10 blur-[120px]" />

      {/* content */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-16 lg:px-24 max-w-[640px] md:max-w-[760px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            {/* overline */}
            <p className="text-accent text-[11px] sm:text-xs uppercase tracking-[0.3em] mb-5">
              {slide.overline}
            </p>

            {/* headline */}
            <div className="space-y-1 sm:space-y-2 mb-6">
              {slide.headline.map((line, i) => (
                <h1
                  key={i}
                  className="editorial-heading leading-[0.95] tracking-tight text-[clamp(1.8rem,7vw,3rem)] sm:text-[clamp(2rem,6vw,4rem)] lg:text-[clamp(3rem,5vw,5.5rem)]"
                >
                  {line}
                </h1>
              ))}
            </div>

            {/* description */}
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed max-w-md mb-8">
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <MagneticButton className="bg-accent text-accent-foreground rounded-full px-7 h-[46px] flex items-center justify-center text-sm sm:text-base">
                {slide.cta} →
              </MagneticButton>

              <MagneticButton className="glass border border-orange-500 rounded-full px-7 h-[46px] flex items-center justify-center text-sm sm:text-base">
                Contact Us
              </MagneticButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* indicators */}
      <div className="absolute bottom-20 left-6 sm:left-8 md:left-24 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-[2px] transition-all duration-500 ${
              i === current
                ? "w-10 bg-accent"
                : "w-5 bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;