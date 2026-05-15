"use client";

import { useEffect, useRef } from "react";
import { STATS } from "@/constants/data";

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { width, height } = containerRef.current.getBoundingClientRect();
      const x = (clientX / width - 0.5) * 20;
      const y = (clientY / height - 0.5) * 20;
      containerRef.current.style.setProperty("--mouse-x", `${x}px`);
      containerRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial gradient */}
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.03] blur-[120px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Floating orbs */}
        <div className="animate-float absolute right-[15%] top-[20%] h-2 w-2 rounded-full bg-accent/20" />
        <div
          className="animate-float absolute left-[20%] bottom-[30%] h-1.5 w-1.5 rounded-full bg-accent/15"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="animate-float absolute right-[30%] bottom-[20%] h-1 w-1 rounded-full bg-accent/25"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8">
        {/* Status Badge */}
        <div className="animate-fade-in-up mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/50 px-4 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs tracking-wider text-muted-foreground">
            Available for new projects
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="animate-fade-in-up stagger-1 mb-6 text-5xl font-bold leading-[1.1] tracking-tight opacity-0 sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="text-foreground">Crafting </span>
          <span className="text-gradient-animated">Digital</span>
          <br />
          <span className="text-foreground">Experiences</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up stagger-2 mx-auto mb-10 max-w-xl text-base leading-relaxed text-muted-foreground opacity-0 sm:text-lg">
          I design and develop modern web solutions that are clean, performant,
          and built to help your business grow.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up stagger-3 flex flex-col items-center justify-center gap-4 opacity-0 sm:flex-row">
          <a
            href="#portfolio"
            id="hero-cta-portfolio"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-background transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
          >
            <span className="relative z-10">View My Work</span>
            <svg
              className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
            <div className="absolute inset-0 -translate-x-full bg-accent-muted transition-transform duration-500 group-hover:translate-x-0" />
          </a>
          <a
            href="#contact"
            id="hero-cta-contact"
            className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-sm text-muted-foreground transition-all duration-300 hover:border-border-hover hover:text-foreground"
          >
            Get in Touch
          </a>
        </div>

        {/* Stats */}
        <div className="animate-fade-in-up stagger-4 mt-20 grid grid-cols-2 gap-6 border-t border-border pt-10 opacity-0 sm:grid-cols-4 sm:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-foreground sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs tracking-wider text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-muted to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
