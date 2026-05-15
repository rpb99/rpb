import type { Project } from "@/types/portfolio";

export const SITE_CONFIG = {
  name: "RPB",
  title: "RPB — Creative Developer & Designer",
  description:
    "Professional portfolio showcasing modern web development, UI/UX design, and creative digital solutions. Let's build something extraordinary together.",
  url: "https://rpb.io",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const PROJECTS: readonly Project[] = [
  {
    id: "luxe-store",
    title: "Luxe Store",
    category: "E-Commerce",
    description:
      "A premium e-commerce platform with an immersive shopping experience, featuring real-time inventory, dynamic pricing, and a seamless checkout flow.",
    image: "/projects/ecommerce.png",
    tags: ["Next.js", "Stripe", "Tailwind CSS", "PostgreSQL"],
    year: "2025",
    link: "#",
  },
  {
    id: "pulse-analytics",
    title: "Pulse Analytics",
    category: "SaaS Dashboard",
    description:
      "An enterprise-grade analytics dashboard with real-time data visualization, custom reporting, and AI-powered insights for business intelligence.",
    image: "/projects/dashboard.png",
    tags: ["React", "D3.js", "Node.js", "MongoDB"],
    year: "2025",
    link: "#",
  },
  {
    id: "nova-fintech",
    title: "Nova Finance",
    category: "Fintech App",
    description:
      "A modern mobile banking application with secure transactions, portfolio tracking, budgeting tools, and cryptocurrency integration.",
    image: "/projects/ecommerce.png",
    tags: ["React Native", "TypeScript", "GraphQL", "AWS"],
    year: "2024",
    link: "#",
  },
  {
    id: "atlas-travel",
    title: "Atlas Travel",
    category: "Web Platform",
    description:
      "An AI-powered travel planning platform with personalized itineraries, real-time booking, and immersive destination previews.",
    image: "/projects/dashboard.png",
    tags: ["Next.js", "OpenAI", "Mapbox", "Prisma"],
    year: "2024",
    link: "#",
  },
  {
    id: "echo-social",
    title: "Echo Social",
    category: "Social Media",
    description:
      "A privacy-first social networking platform with end-to-end encryption, decentralized content hosting, and creator monetization.",
    image: "/projects/ecommerce.png",
    tags: ["Vue.js", "WebRTC", "Redis", "Docker"],
    year: "2024",
    link: "#",
  },
  {
    id: "zenith-health",
    title: "Zenith Health",
    category: "Healthcare",
    description:
      "A comprehensive telehealth platform connecting patients with healthcare providers through video consultations and health monitoring.",
    image: "/projects/dashboard.png",
    tags: ["Next.js", "WebSocket", "HIPAA", "Tailwind"],
    year: "2023",
    link: "#",
  },
] as const;

export const SERVICES = [
  {
    title: "Web Development",
    description:
      "Building performant, scalable web applications with modern frameworks and best practices.",
    icon: "code",
  },
  {
    title: "UI/UX Design",
    description:
      "Crafting intuitive interfaces and seamless user experiences that delight and convert.",
    icon: "palette",
  },
  {
    title: "Mobile Development",
    description:
      "Creating native-quality cross-platform mobile apps with smooth animations and offline support.",
    icon: "smartphone",
  },
  {
    title: "Consulting",
    description:
      "Providing strategic technical guidance to help teams ship better products, faster.",
    icon: "lightbulb",
  },
] as const;

export const STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
] as const;
