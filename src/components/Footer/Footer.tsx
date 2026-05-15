import { SITE_CONFIG, NAV_LINKS } from "@/constants/data";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-surface py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#home" className="group text-xl font-bold tracking-tight">
              <span className="text-foreground transition-colors duration-300 group-hover:text-accent">
                {SITE_CONFIG.name}
              </span>
              <span className="text-accent">.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Crafting digital experiences that are clean, performant, and built
              to make an impact.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-muted">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-muted">
              Connect
            </h3>
            <ul className="space-y-3">
              {[
                { name: "GitHub", href: "#" },
                { name: "LinkedIn", href: "#" },
                { name: "Twitter / X", href: "#" },
                { name: "Dribbble", href: "#" },
              ].map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    className="text-sm text-muted-foreground transition-colors duration-300 hover:text-accent"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted">
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Designed & built with precision.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
