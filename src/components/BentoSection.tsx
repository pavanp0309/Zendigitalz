import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

const advantageCards = [
  {
    id: 1,
    title: "Data-Driven Results",
    description: "Every strategy backed by analytics and market intelligence. Decisions rooted in data.",
    size: "large",
    stat: "200%",
    statLabel: "Avg ROI Increase",
  },
  {
    id: 2,
    title: "Rapid Execution",
    description: "48-hour response time and agile delivery. Your timeline is our priority.",
    size: "medium",
    stat: "48hrs",
    statLabel: "Response Time",
  },
  {
    id: 3,
    title: "Proven Expertise",
    description: "500+ projects across industries. Trusted globally.",
    size: "small",
  },
  {
    id: 4,
    title: "Scalable Systems",
    description: "Architecture designed to grow with your ambitions. Built for sustainable success.",
    size: "medium",
  },
  {
    id: 5,
    title: "Global Network",
    description: "Operating across continents with local expertise.",
    size: "small",
  },
  {
    id: 6,
    title: "Premium Support",
    description: "Dedicated account management and strategic guidance throughout partnership.",
    size: "small",
  },
];

interface AdvantageCardProps {
  card: typeof advantageCards[0];
  index: number;
}

const AdvantageCard = ({ card, index }: AdvantageCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <ScrollReveal delay={index * 0.06}>
      <motion.div
        className="relative h-full rounded-lg border border-border/50 p-6 md:p-8 group overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{ y: isHovered ? -6 : 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {/* Subtle background */}
        <div className="absolute inset-0 bg-card rounded-lg -z-10" />

        {/* Top accent line on hover */}
        <motion.div
          className="absolute top-0 left-0 h-px bg-accent"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? "32px" : 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className="relative z-10 flex flex-col gap-3 h-full">
          {/* Large stat card variant */}
          {card.stat ? (
            <>
              <motion.h3
                className="text-gradient-accent text-3xl md:text-5xl font-grotesk font-bold"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                {card.stat}
              </motion.h3>
              <p className="text-accent text-xs md:text-sm font-grotesk uppercase tracking-widest">
                {card.statLabel}
              </p>
            </>
          ) : (
            <>
              {/* Regular title with underline */}
              <div className="relative overflow-hidden">
                <motion.h3
                  className="text-lg md:text-xl font-grotesk font-bold text-foreground"
                  animate={{ color: isHovered ? "hsl(var(--accent))" : "hsl(var(--foreground))" }}
                  transition={{ duration: 0.2 }}
                >
                  {card.title}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: isHovered ? "100%" : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.h3>
              </div>
            </>
          )}

          {/* Description */}
          <p
            className={`${
              card.stat
                ? "text-muted-foreground text-sm md:text-base"
                : card.size === "large"
                  ? "text-muted-foreground text-sm md:text-base"
                  : "text-muted-foreground text-xs md:text-sm"
            } leading-relaxed ${card.stat ? "mt-2" : ""}`}
          >
            {card.description}
          </p>

          {/* Arrow indicator - subtle reveal */}
          <motion.div
            className="mt-auto pt-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-accent text-xs font-medium uppercase tracking-wider">
              Learn →
            </span>
          </motion.div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
};

const BentoSection = () => {
  return (
    <section className="relative py-24 md:py-32 px-8 md:px-16 lg:px-24">
      <ScrollReveal>
        <p className="text-accent font-grotesk text-xs uppercase tracking-[0.3em] mb-4">
          Why Choose Zendigitalz
        </p>
        <h2 className="editorial-heading text-[clamp(2rem,5vw,4.5rem)] text-foreground mb-20 md:mb-28 max-w-3xl">
          The{" "}
          <span className="font-serif italic text-gradient-accent">
            Zendigitalz
          </span>{" "}
          Advantage
        </h2>
      </ScrollReveal>

      {/* 6-card asymmetrical bento grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 auto-rows-[320px] md:auto-rows-[300px] lg:auto-rows-[280px]">
        {/* Card 1: Large - 2x2 */}
        <div className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
          <AdvantageCard card={advantageCards[0]} index={0} />
        </div>

        {/* Card 2: Medium - 2x1 */}
        <div className="sm:col-span-2 lg:col-span-2">
          <AdvantageCard card={advantageCards[1]} index={1} />
        </div>

        {/* Card 3: Small - 1x1 */}
        <div className="sm:col-span-1 lg:col-span-1">
          <AdvantageCard card={advantageCards[2]} index={2} />
        </div>

        {/* Card 4: Medium - 2x1 */}
        <div className="sm:col-span-2 lg:col-span-2">
          <AdvantageCard card={advantageCards[3]} index={3} />
        </div>

        {/* Card 5: Small - 1x1 */}
        <div className="sm:col-span-1 lg:col-span-1">
          <AdvantageCard card={advantageCards[4]} index={4} />
        </div>

        {/* Card 6: Small - 1x1 */}
        <div className="sm:col-span-1 lg:col-span-1">
          <AdvantageCard card={advantageCards[5]} index={5} />
        </div>
      </div>
    </section>
  );
};

export default BentoSection;
