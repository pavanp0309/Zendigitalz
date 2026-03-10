import { useRef } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";
import { useEffect } from "react";
import ScrollReveal from "./ScrollReveal";

const AnimatedCounter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 50, damping: 30 });
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isInView) motionValue.set(target);
  }, [isInView, target, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = Math.round(latest) + suffix;
      }
    });
    return unsubscribe;
  }, [spring, suffix]);

  return <span ref={(el) => { (ref as any).current = el; (displayRef as any).current = el; }}>0{suffix}</span>;
};

const metrics = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 12, suffix: "", label: "Industry Awards" },
  { value: 40, suffix: "M+", label: "Users Reached" },
];

const MetricsSection = () => {
  return (
    <section className="relative py-24 px-8 md:px-16 lg:px-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
        {metrics.map((m, i) => (
          <ScrollReveal key={m.label} delay={i * 0.1}>
            <div className="text-center md:text-left">
              <div className="text-[clamp(2rem,6vw,5rem)] font-grotesk font-bold text-foreground editorial-heading">
                <AnimatedCounter target={m.value} suffix={m.suffix} />
              </div>
              <p className="text-muted-foreground text-sm mt-2 uppercase tracking-widest">{m.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default MetricsSection;
