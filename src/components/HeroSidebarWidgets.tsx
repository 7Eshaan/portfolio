import Image from "next/image";
import { portfolioData } from "@/lib/portfolio";

const TRACK_COPIES = ["copy-1", "copy-2", "copy-3"] as const;
const BELT_PASSES = ["pass-1", "pass-2"] as const;

function SpotifyIcon() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="listening-spotify"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.308a.748.748 0 0 1-1.029.248c-2.818-1.722-6.365-2.111-10.542-1.157a.75.75 0 0 1-.334-1.462c4.571-1.044 8.493-.595 11.657 1.339a.75.75 0 0 1 .248 1.032zm1.468-3.266a.937.937 0 0 1-1.288.309c-3.225-1.982-8.141-2.556-11.955-1.398a.937.937 0 1 1-.545-1.793c4.357-1.323 9.772-.682 13.479 1.595a.937.937 0 0 1 .309 1.287zm.126-3.401c-3.868-2.297-10.248-2.509-13.941-1.388a1.124 1.124 0 1 1-.653-2.152c4.239-1.287 11.286-1.038 15.738 1.605a1.124 1.124 0 0 1-1.144 1.935z" />
    </svg>
  );
}

function ListeningToCard() {
  const { title, artist, album, cover, url } = portfolioData.hero.listening;

  const renderTrackHalf = (hidden: boolean) => (
    <div className="hero-marquee-half" aria-hidden={hidden || undefined}>
      {TRACK_COPIES.map((copyId) => (
        <span key={`${copyId}-${title}`} className="listening-item">
          <span className="listening-song">{title}</span>
          <span className="listening-sep">·</span>
          <span className="listening-meta">{artist}</span>
          <span className="listening-sep">·</span>
          <span className="listening-meta">{album}</span>
        </span>
      ))}
    </div>
  );

  return (
    <section aria-label="Listening to" className="hero-widget">
      <p className="listening-label">
        <span className="eq" aria-hidden="true">
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
        </span>
        <span>LISTENING TO</span>
      </p>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${title} by ${artist} — open in Spotify`}
        className="listening-card"
      >
        <Image
          src={cover}
          alt={`${album} album cover`}
          width={42}
          height={42}
          className="listening-cover"
        />
        <div className="listening-marquee">
          <div className="listening-marquee-track">
            {renderTrackHalf(false)}
            {renderTrackHalf(true)}
          </div>
        </div>
        <SpotifyIcon />
      </a>
    </section>
  );
}

function SoftwareConveyor() {
  const { apps } = portfolioData.hero;

  const renderAppsHalf = (hidden: boolean) => (
    <ul className="apps-belt-half" aria-hidden={hidden || undefined}>
      {BELT_PASSES.map((passId, passIndex) =>
        apps.map((app) => (
          <li key={`${passId}-${app.name}`} className="apps-belt-item">
            <a
              href={app.url}
              target="_blank"
              rel="noreferrer"
              title={`${app.name} — ${app.note}`}
              aria-label={`${app.name}, ${app.note}`}
              tabIndex={hidden || passIndex > 0 ? -1 : undefined}
              className="apps-belt-link"
            >
              <Image
                src={app.icon}
                alt=""
                width={38}
                height={38}
                unoptimized={app.icon.endsWith(".svg")}
                className={
                  app.fullBleed
                    ? "apps-belt-icon apps-belt-icon--bleed"
                    : "apps-belt-icon"
                }
              />
            </a>
          </li>
        )),
      )}
    </ul>
  );

  return (
    <section aria-labelledby="software-use-heading" className="hero-widget">
      <h2 id="software-use-heading" className="apps-heading">
        Software I use
      </h2>
      <div className="apps-belt">
        <div className="apps-belt-track">
          {renderAppsHalf(false)}
          {renderAppsHalf(true)}
        </div>
      </div>
    </section>
  );
}

export function HeroSidebarWidgets() {
  return (
    <div className="hero-widgets">
      <ListeningToCard />
      <SoftwareConveyor />
    </div>
  );
}
