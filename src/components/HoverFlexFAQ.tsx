import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const items = [
  {
    id: "01",
    title: "Joy of Traveling",
    description:
      "Discover the emotional richness that comes from immersive journeys and cultural exploration.",
    image: "https://picsum.photos/500/700?1",
  },
  {
    id: "02",
    title: "Purposeful Journey",
    description:
      "Every trip can teach something new. When we travel with purpose, every step feels meaningful and alive.",
    image: "https://picsum.photos/500/700?2",
  },
  {
    id: "03",
    title: "Smart Trip Planning",
    description:
      "Structure your adventures with clarity and intention for maximum impact.",
    image: "https://picsum.photos/500/700?3",
  },
  {
    id: "04",
    title: "Memories Beyond Photos",
    description:
      "Moments that go deeper than documentation — they transform perspective.",
    image: "https://picsum.photos/500/700?4",
  },
  {
    id: "05",
    title: "Budget Adventures",
    description:
      "Extraordinary experiences don’t require extraordinary budgets.",
    image: "https://picsum.photos/500/700?5",
  },
];

const HoverFlexSection = () => {
  const [active, setActive] = useState<number | null>(1);

  return (
    <section className="relative bg-black text-white py-12 md:py-24 px-6 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">
  Frequently <span className="bg-[#FF6A3D] text-white px-2 py-1 rounded-md">Asked</span>
</p>
        <h2 className="text-[clamp(2.2rem,4vw,3.8rem)] font-semibold text-foreground max-w-3xl mb-20">
          Clear answers. <span className="font-serif italic text-white/80">No noise.</span>
        </h2>

        <div className="space-y-6">

        {items.map((item, index) => {
          const isActive = active === index;

          return (
            <motion.div
              key={item.id}
              onMouseEnter={() => setActive(index)}
              className="relative border border-white/10 cursor-pointer rounded-lg overflow-hidden"
              animate={{
                backgroundColor: isActive ? "#E6FF00" : "rgba(255,255,255,0.05)",
                color: isActive ? "#000" : "#fff",
              }}
              transition={{ duration: 0.3 }}
              whileHover={!isActive ? { backgroundColor: "rgba(255,255,255,0.08)" } : {}}
            >
              <div className="flex items-center justify-between py-6 px-8 md:py-8 md:px-10 gap-4">

                {/* LEFT CONTENT */}
                <div className="flex-1">
                  <div className="flex items-start gap-6">
                    <span className={`font-mono text-2xl font-bold flex-shrink-0 ${
                      isActive ? "text-black" : "text-accent"
                    }`}>
                      {item.id}
                    </span>

                    <div className="flex-1">
                      <h3 className={`text-2xl font-bold ${
                        isActive ? "text-black" : "text-white"
                      }`}>
                        {item.title}
                      </h3>

                      <AnimatePresence>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`mt-3 text-sm leading-relaxed max-w-2xl overflow-hidden ${
                              isActive ? "text-black/70" : "text-white/70"
                            }`}
                          >
                            {item.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">

                  {/* Floating Image */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.img
                        key={item.image}
                        src={item.image}
                        initial={{ opacity: 0, scale: 0.85, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.85, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className="hidden md:block w-28 h-36 object-cover rounded-lg shadow-lg"
                      />
                    )}
                  </AnimatePresence>

                  {/* Arrow Button */}
                  <motion.div
                    animate={{ rotate: isActive ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all ${
                      isActive
                        ? "border-black/30 text-black/60"
                        : "border-white/30 text-white/50 group-hover:border-white/50"
                    }`}
                  >
                    <ArrowUpRight size={18} strokeWidth={2.5} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      </div>
    </section>
  );
};

export default HoverFlexSection;