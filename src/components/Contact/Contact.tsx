"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={sectionRef} className="relative py-32">
      {/* Section divider */}
      <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left side: CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.3em] text-accent">
              Get in Touch
            </span>
            <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Let&apos;s create
              <br />
              <span className="text-gradient">something great</span>
            </h2>
            <p className="mb-10 max-w-md text-lg leading-relaxed text-muted-foreground">
              Have a project in mind? I&apos;d love to hear about it. Let&apos;s
              discuss how I can help bring your ideas to life.
            </p>

            {/* Contact info */}
            <div className="space-y-6">
              <a
                href="mailto:hello@rpb.io"
                id="contact-email"
                className="group flex items-center gap-4 transition-colors duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-elevated transition-colors duration-300 group-hover:border-accent/30">
                  <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-muted">Email</div>
                  <div className="text-sm text-foreground transition-colors duration-300 group-hover:text-accent">
                    hello@rpb.io
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-elevated">
                  <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-muted">Location</div>
                  <div className="text-sm text-foreground">
                    Available Worldwide
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3 pt-4">
                {[
                  { name: "GitHub", href: "#" },
                  { name: "LinkedIn", href: "#" },
                  { name: "Twitter", href: "#" },
                  { name: "Dribbble", href: "#" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:border-accent/30 hover:text-accent"
                    aria-label={social.name}
                  >
                    <span className="text-xs font-medium">
                      {social.name.slice(0, 2)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              id="contact-form"
              className="space-y-6 rounded-2xl border border-border bg-surface-elevated p-8 lg:p-10"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors duration-300 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email-input"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email-input"
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors duration-300 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Project Inquiry"
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors duration-300 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/50 transition-colors duration-300 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/20"
                />
              </div>

              <button
                type="submit"
                id="contact-submit"
                className="group relative w-full overflow-hidden rounded-lg bg-accent py-3.5 text-sm font-medium text-background transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 -translate-x-full bg-accent-muted transition-transform duration-500 group-hover:translate-x-0" />
              </button>

              <p className="text-center text-[11px] text-muted">
                I&apos;ll get back to you within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
