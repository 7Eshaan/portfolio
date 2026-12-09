import { ThemeToggle } from "@/components/ThemeToggle";
import { portfolioData } from "@/lib/portfolio";

export function Navbar() {
  return (
    <nav className="nav" aria-label="Primary">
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
