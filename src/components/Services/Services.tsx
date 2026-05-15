"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SERVICES } from "@/constants/data";

interface ServiceIconProps {
  readonly icon: string;
}

const ServiceIcon: React.FC<ServiceIconProps> = ({ icon }) => {
  const icons: Record<string, React.ReactNode> = {
    code: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    palette: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" />
      </svg>
    ),
    smartphone: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
    lightbulb: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  };

  return <>{icons[icon] ?? icons.code}</>;
};

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={sectionRef} className="relative py-32">
      {/* Section divider */}
      <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.3em] text-accent">
            Services
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            What I Do
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            Comprehensive solutions tailored to bring your vision to life, from
            concept through delivery and beyond.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface-elevated p-8 transition-all duration-500 hover:border-border-hover hover:shadow-lg hover:shadow-accent/5"
            >
              {/* Subtle gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 transition-all duration-700 group-hover:from-accent/[0.02] group-hover:via-transparent group-hover:to-accent/[0.04]" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-accent transition-colors duration-300 group-hover:border-accent/30">
                  <ServiceIcon icon={service.icon} />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-lg font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>

              {/* Corner accent */}
              <div className="absolute -bottom-1 -right-1 h-16 w-16 rounded-tl-2xl border-l border-t border-accent/0 transition-all duration-500 group-hover:border-accent/20" />
            </motion.div>
          ))}
        </div>

        {/* Process section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20"
        >
          <h3 className="mb-10 text-center text-xs font-medium uppercase tracking-[0.3em] text-muted">
            My Process
          </h3>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {[
              { step: "01", title: "Discover", desc: "Understanding your goals and vision" },
              { step: "02", title: "Design", desc: "Crafting the perfect user experience" },
              { step: "03", title: "Develop", desc: "Building with clean, scalable code" },
              { step: "04", title: "Deliver", desc: "Launch, optimize, and iterate" },
            ].map((item) => (
              <div
                key={item.step}
                className="group bg-surface-elevated p-8 transition-colors duration-300 hover:bg-surface"
              >
                <span className="mb-3 block text-2xl font-bold text-accent/30 transition-colors duration-300 group-hover:text-accent/60">
                  {item.step}
                </span>
                <h4 className="mb-1 font-semibold text-foreground">
                  {item.title}
                </h4>
                <p className="text-xs leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
