import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";
import { useState } from "react";
import { motion } from "framer-motion";

interface Post {
  id: string;
  image: string;
  title: string;
  excerpt: string;
  description: string;
  readTime: string;
  tags: string[];
}

// placeholder data - real site would fetch from API
const posts: Post[] = [
  {
    id: "post-1",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop",
    title: "Building Digital Authority in 2026",
    excerpt: "Strategic frameworks for establishing category dominance through precision engineering.",
    description: "Explore how leading brands are using data-driven positioning and architectural thinking to create lasting digital authority. Learn the systems that drive sustainable growth.",
    readTime: "5 min read",
    tags: ["Strategy", "Digital"],
  },
  {
    id: "post-2",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop",
    title: "Performance Web Design Principles",
    excerpt: "The intersection of speed, aesthetics, and conversion optimization.",
    description: "Discover how top-tier agencies balance visual brilliance with performance metrics. We break down the technical and strategic approaches that separate premium experiences.",
    readTime: "7 min read",
    tags: ["Design", "Performance"],
  },  
   {
    id: "post-3",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop",
    title: "Performance Web Design Principles",
    excerpt: "The intersection of speed, aesthetics, and conversion optimization.",
    description: "Discover how top-tier agencies balance visual brilliance with performance metrics. We break down the technical and strategic approaches that separate premium experiences.",
    readTime: "7 min read",
    tags: ["Design", "Performance"],
  }, 
];

const BlogSection = () => {
  return (
    <section
      id="blog"
      className="relative py-12 px-6 md:px-16 lg:px-24"
    >
      <ScrollReveal>
        <p className="text-accent text-xs uppercase tracking-[0.25em] mb-3">
          Strategic  <span className="bg-[#FF6A3D] text-white px-2 py-2 rounded-md">Intelligence</span> 
        </p>
        <h2 className="text-[clamp(2.2rem,4vw,3.8rem)] font-semibold text-foreground max-w-2xl mb-14">
          Insights shaping digital authority
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <ScrollReveal key={post.id}>
<article className="group relative flex flex-col h-full rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-2 hover:border-accent/40">

  {/* Image */}
  <div className="relative aspect-video overflow-hidden flex-shrink-0">
    <img
      src={post.image}
      alt={post.title}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      loading="lazy"
    />

    <span className="absolute top-4 left-4 bg-background/70 backdrop-blur-md text-xs px-3 py-1 rounded-full border border-border">
      {post.readTime}
    </span>
  </div>

  {/* Content */}
  <div className="p-6 flex flex-col flex-1">

    {/* Title + Excerpt */}
    <div>
      <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300 line-clamp-2">
        {post.title}
      </h3>

      {/* <p className="text-sm text-muted-foreground mt-4 line-clamp-2">
        {post.excerpt}
      </p> */}
    </div>

    {/* Footer */}
    {/* addons :border-t border-border */}
    <div className="mt-auto pt-6  flex items-center justify-between">

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-muted overflow-hidden">
          <img
            src="https://i.pravatar.cc/40"
            alt="Author"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            Zendigitalz Team
          </p>
          <p className="text-xs text-muted-foreground">
            June 2026
          </p>
        </div>
      </div>

      {/* Read More */}
      <button className="text-sm font-medium text-accent hover:underline transition-all">
        Read More →
      </button>

    </div>
  </div>
</article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
export default BlogSection;
