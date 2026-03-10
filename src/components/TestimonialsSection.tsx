import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    logo: "hulu",
    rating: "4.9",
    quote:
      "The progress tracker is fantastic. It’s motivating to see how much I've improved over time.",
    name: "Kate Davis",
    username: "frable_captain_8",
  },
  {
    logo: "HBO max",
    rating: "3.2",
    quote:
      "The app has a great mix of usability and performance. A seamless experience overall.",
    name: "Martin Kazlauskas",
    username: "sartorial_statue_59",
  },
  {
    logo: "Disney+",
    rating: "4.9",
    quote:
      "Consistent execution, intuitive design, and measurable improvement in engagement.",
    name: "Sanjay Sharma",
    username: "voracious_rainbows_68",
  },
  {
    logo: "STARZ",
    rating: "3.2",
    quote:
      "A well-balanced system built with long-term scalability in mind.",
    name: "Tawanna Afumba",
    username: "intrinsigent_joelam_15",
  },
  {
    logo: "VIX",
    rating: "4.9",
    quote:
      "Thoughtful architecture and premium execution across every detail.",
    name: "Larry King",
    username: "pendulous_unicorn_46",
  },
  {
    logo: "prime video",
    rating: "3.2",
    quote:
      "Precision-driven development with measurable impact.",
    name: "Fatima Mohamed",
    username: "salubrious_artist_72",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-12 px-6 md:px-16 lg:px-24 ">

      {/* Header */}
      <ScrollReveal>
        <h2 className="text-4xl font-semibold text-center text-[#1F2F56]">
          Our trusted <span className="bg-[#FF6A3D] text-white px-2 py-1 rounded-md">Clients</span>
        </h2>
        <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
          Our mission is to drive progress and enhance the lives of our customers by delivering superior products and services that exceed expectations.
        </p>
      </ScrollReveal>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

        {testimonials.map((t, i) => (
          <ScrollReveal key={i} delay={i * 0.05}>
            <div
              className={`bg-black rounded-2xl p-6 h-[220px] flex flex-col justify-between shadow-sm border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                i === 0 ? "rotate-[5deg]" : ""
              }`}
            >
              {/* Top */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-[#1F2F56] text-sm capitalize">
                    {t.logo}
                  </span>
                  <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                    {t.rating} ★
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                  "{t.quote}"
                </p>
              </div>

              {/* Bottom */}
              <div>
                <p className="text-sm font-semibold text-[#1F2F56]">
                  {t.name}
                </p>
                <p className="text-xs text-gray-500">
                  {t.username}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}

      </div>
    </section>
  );
};

export default TestimonialsSection;