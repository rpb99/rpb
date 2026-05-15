import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RPB — Creative Developer & Designer",
  description:
    "Professional portfolio showcasing modern web development, UI/UX design, and creative digital solutions. Let's build something extraordinary together.",
  keywords: [
    "web developer",
    "UI/UX designer",
    "portfolio",
    "Next.js",
    "React",
    "TypeScript",
    "freelance",
  ],
  authors: [{ name: "RPB" }],
  openGraph: {
    title: "RPB — Creative Developer & Designer",
    description:
      "Professional portfolio showcasing modern web development, UI/UX design, and creative digital solutions.",
    url: "https://rpb.io",
    siteName: "RPB Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "RPB — Creative Developer & Designer",
    description:
      "Professional portfolio showcasing modern web development, UI/UX design, and creative digital solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="noise-overlay min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
