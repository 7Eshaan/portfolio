import Image from "next/image";
import { portfolioData } from "@/lib/portfolio";
import { HeroSidebarWidgets } from "./HeroSidebarWidgets";

export function Hero() {
  const { hero, socialLinks, about } = portfolioData;

  return (
    <header className="hero">
      <div className="hero-banner-band">
        <div className="hero-banner-media" aria-hidden="true">
          <Image
            src={hero.banner.src}
            alt=""
            fill
            sizes="(max-width: 900px) 92vw, 765px"
            className="hero-banner-img"
            priority
          />
          <div className="hero-banner-scrim" />
        </div>

        <div className="hero-left-top">
          <p className="greeting">{hero.greeting}</p>
          <div className="hero-buttons">
            <a href="#projects" className="pill-btn pill-btn--primary">
              View projects
            </a>
            <a href="#contact" className="pill-btn pill-btn--ghost">
              Contact me
            </a>
          </div>
          <div className="hero-socials">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-right-top">
          <div className="hero-hi-wrap">
            <div className="hero-hi-stack">
              <span className="hero-hi">{hero.hiText}</span>
              <span className="hero-hi hero-hi--dim" aria-hidden="true">
                {hero.hiText}
              </span>
            </div>
          </div>

          <div className="hero-name-slot">
            <h1 className="hero-name">{hero.name}</h1>
          </div>
        </div>
      </div>

      <p className="hero-role">
        {hero.rolePrefix} <span>{hero.roleHighlight}</span>
      </p>

      <HeroSidebarWidgets />

      <section
        id="about"
        className="hero-right-bottom hero-about"
        aria-labelledby="hero-about-label"
      >
        <p className="hero-about-label" id="hero-about-label">
          <span className="hero-about-mark" aria-hidden="true" />
          <span>{about.label}</span>
        </p>
        <div className="hero-about-copy">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </header>
  );
}
