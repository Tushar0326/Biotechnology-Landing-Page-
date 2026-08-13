import { Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { label: "Research", href: "#research" },
  { label: "Technology", href: "#technology" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "GitHub", href: "#", icon: Github },
];

export default function Footer() {
  return (
    <footer className="border-t border-border section-padding pb-10 pt-16">
      <div className="mx-auto max-w-360">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              className="font-display text-sm font-medium tracking-[0.18em] text-foreground"
              aria-label="Nexora Bio home"
            >
              NEXORA BIO
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Engineering biology for what comes next.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-3" role="list">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-300 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:border-accent/30 hover:text-foreground"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            &copy; 2026 Nexora Bio. All rights reserved.
          </p>
          <p className="text-xs text-muted/60">
            A fictional design concept for demonstration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
