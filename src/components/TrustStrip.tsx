import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const companies = [
  "NVIDIA", "Stripe", "Vercel", "Linear", "Figma",
  "Notion", "Arc", "Supabase", "Datadog", "Loom",
  "Scale AI", "Ramp", "Webflow", "PostHog", "Retool",
];

const LogoItem = ({ name }: { name: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="flex items-center justify-center px-8 py-4 select-none cursor-pointer relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.08, y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {/* Glass-morphism badge background */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md"
        animate={{
          boxShadow: isHovered
            ? "0 0 20px rgba(255, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
            : "0 0 0px rgba(255, 255, 255, 0), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Subtle radial glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-xl opacity-0 blur-xl"
        style={{
          background: "radial-gradient(circle at center, rgba(255, 255, 255, 0.1) 0%, transparent 70%)",
        }}
        animate={{ opacity: isHovered ? 0.5 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Logo text */}
      <motion.span
        className="relative text-muted-foreground font-grotesk text-xs md:text-sm font-semibold tracking-[0.15em] uppercase whitespace-nowrap z-10"
        animate={{
          color: isHovered ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.4)",
          textShadow: isHovered
            ? "0 0 16px rgba(255, 255, 255, 0.2)"
            : "0 0 0px rgba(255, 255, 255, 0)",
        }}
        transition={{ duration: 0.3 }}
      >
        {name}
      </motion.span>
    </motion.div>
  );
};

const TrustStrip = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="relative py-12 overflow-hidden">
      {/* Ambient gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/[0.08] to-transparent rounded-full blur-3xl opacity-40 -translate-y-1/2" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-gradient-to-bl from-blue-500/[0.05] to-transparent rounded-full blur-3xl opacity-40 -translate-y-1/2" />
      </div>

      <ScrollReveal>
        <div className="relative z-10 text-center mb-10">
          <p className="text-center text-muted-foreground/50 text-xs font-grotesk uppercase tracking-[0.4em] mb-2">
            Trusted by industry leaders
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <div
        className="relative group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Enhanced fade masks with smoother gradient */}
        <div className="absolute left-0 top-0 bottom-0 w-96 z-10 bg-gradient-to-r from-background via-background/40 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-96 z-10 bg-gradient-to-l from-background via-background/40 to-transparent pointer-events-none" />

        <div className="flex overflow-hidden relative">
          <motion.div
            className="flex shrink-0 gap-2"
            animate={{ x: isPaused ? 0 : ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
                pause: isPaused,
              },
            }}
          >
            {[...companies, ...companies].map((name, i) => (
              <LogoItem key={`${name}-${i}`} name={name} />
            ))}
          </motion.div>
        </div>
      </div>

      <div className="section-divider mt-10" />
    </section>
  );
};

export default TrustStrip;
