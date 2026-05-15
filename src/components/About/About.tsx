"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="relative py-32">
      {/* Section divider line */}
      <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left: Label & Heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.3em] text-accent">
              About Me
            </span>
            <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Building digital products
              <br />
              <span className="text-muted-foreground">with purpose & craft</span>
            </h2>

            {/* Image / Visual element */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-elevated">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10" />
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-surface">
                    <svg
                      className="h-8 w-8 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-muted">
                    Passionate about clean code
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              I&apos;m a creative developer and designer with over 5 years of
              experience building digital products that combine exceptional
              aesthetics with powerful functionality.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              My approach blends technical precision with creative vision. I
              believe every pixel matters, and every interaction should feel
              intentional. From concept to deployment, I focus on creating
              solutions that not only look stunning but also drive real business
              results.
            </p>

            {/* Skills tags */}
            <div className="mb-10">
              <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-muted">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "TypeScript",
                  "React",
                  "Next.js",
                  "Node.js",
                  "Tailwind CSS",
                  "PostgreSQL",
                  "Figma",
                  "AWS",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs text-muted-foreground transition-colors duration-200 hover:border-accent/30 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience highlights */}
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-xl border border-border bg-surface-elevated/50 p-5">
                <div className="mb-1 text-2xl font-bold text-foreground">
                  5+
                </div>
                <div className="text-xs tracking-wider text-muted">
                  Years of Experience
                </div>
              </div>
              <div className="rounded-xl border border-border bg-surface-elevated/50 p-5">
                <div className="mb-1 text-2xl font-bold text-foreground">
                  50+
                </div>
                <div className="text-xs tracking-wider text-muted">
                  Projects Completed
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
