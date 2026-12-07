import { ThemeToggle } from "@/components/ThemeToggle";
import { portfolioData } from "@/lib/portfolio";

export function Navbar() {
  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-left">
        <span>Pages</span>
        <span className="nav-chevron" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>
      <div className="nav-right">
        <div className="nav-links">
          {portfolioData.navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
