import TiltCard from "./TiltCard";
import ScrollReveal from "./ScrollReveal";
import glassPrism from "@/assets/glass-prism.png";
import chromeKnot from "@/assets/chrome-knot.png";
import holographicFluid from "@/assets/holographic-fluid.png";
import heroObject from "@/assets/hero-object.jpg";
import metalMonolith from "@/assets/metallic-monolith.png";

// icons for social/share
import { Linkedin, Twitter, Share2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import { toast } from "sonner";

const services = [
  {
    title: "Digital Strategy",
    micro: "Systems thinking",
    description: "Market positioning, competitive analysis, and growth roadmaps for category dominance.",
    image: heroObject,
    tags: ["Positioning", "Analytics", "Roadmapping"],
  },
  {
    title: "Brand Systems",
    micro: "Identity architecture",
    description: "Comprehensive brand ecosystems — from visual identity to voice — that command recognition.",
    image: chromeKnot,
    tags: ["Identity", "Guidelines", "Voice"],
  },
  {
    title: "Web Engineering",
    micro: "Performance-first",
    description: "Scalable, architecturally sound platforms built at the frontier of what's possible.",
    image: holographicFluid,
    tags: ["Frontend", "Infrastructure", "APIs"],
  },
  {
    title: "Performance Marketing",
    micro: "Data-driven growth",
    description: "Acquisition engines and conversion systems that compound results month over month.",
    image: glassPrism,
    tags: ["SEO", "Paid Media", "CRO"],
  },
  {
    title: "AI & Automation",
    micro: "Intelligent systems",
    description: "Custom AI integrations and workflow automation that scale operations exponentially.",
    image: metalMonolith,
    tags: ["LLMs", "Workflows", "Integration"],
  },
  {
    title: "Conversion Optimization",
    micro: "Revenue engineering",
    description: "Data-backed experimentation and funnel refinement that maximize every interaction.",
    image: heroObject,
    tags: ["A/B Testing", "UX Audit", "Funnels"],
  },
];

const CapabilitiesSection = () => {
  return (
    <section id="services" className="relative py- px-8 md:px-16 lg:px-24">
      <ScrollReveal>
        <p className="text-accent font-grotesk text-sm uppercase tracking-[0.3em] mb-4">
          What <span className="bg-[#FF6A3D] text-white px-2 py-2 rounded-md">We Do</span>
        </p>
        <h2 className="editorial-heading text-[clamp(2rem,5vw,4.5rem)] text-foreground mb-16 max-w-3xl">
          Services built for{" "}
          <span className="font-serif italic text-gradient-accent">
            exceptional
          </span>{" "}
          outcomes
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((svc, i) => (
          <ScrollReveal key={svc.title} delay={i * 0.08}>
            <TiltCard className="h-full">
              <div className="glass rounded-2xl p-5 md:p-6 h-[300px] md:h-[310px] flex flex-col group border border-white/[0.3] relative overflow-hidden">
                {/* Inner reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent pointer-events-none rounded-2xl" />
                {/* Hover glow */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-accent/0 group-hover:bg-accent/30 blur-lg transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="relative w-full h-20 mb-4 rounded-lg overflow-hidden bg-background-secondary/50 flex-shrink-0">
                    <img
                      src={svc.image}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                  </div>
                  <p className="text-accent text-xs font-grotesk uppercase tracking-widest mb-1.5">
                    {svc.micro}
                  </p>
                  <h3 className="text-foreground text-lg md:text-xl font-grotesk font-bold mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                    {svc.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="glass text-xs text-muted-foreground px-3 py-1 rounded-full border border-white/[0.08]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
             
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default CapabilitiesSection;
