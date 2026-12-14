import { TechBrandIcon } from "./TechBrandIcon";

interface ProjectMarkIconProps {
  name: string;
  title: string;
  language: string | null;
}

function getMonogram(label: string): string {
  const cleaned = label.replace(/[^a-zA-Z0-9]/g, "");
  return (cleaned.slice(0, 2) || label.slice(0, 2)).toUpperCase();
}

export function ProjectMarkIcon({
  name,
  title,
  language,
}: ProjectMarkIconProps) {
  const key = name.toLowerCase();

  let mark: React.ReactNode;

  switch (key) {
    case "plewtus":
      mark = (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="11"
            cy="11"
            r="5.5"
            stroke="currentColor"
            strokeWidth={1.75}
          />
          <line
            x1="15.2"
            y1="15.2"
            x2="20"
            y2="20"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
          />
          <circle cx="11" cy="11" r="1.75" fill="var(--accent)" />
        </svg>
      );
      break;

    case "denco":
      mark = (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="5"
            width="11"
            height="2.4"
            rx="1.2"
            fill="currentColor"
          />
          <rect
            x="7"
            y="10.8"
            width="13"
            height="2.4"
            rx="1.2"
            fill="var(--accent)"
          />
          <rect
            x="4"
            y="16.6"
            width="9"
            height="2.4"
            rx="1.2"
            fill="currentColor"
            opacity="0.6"
          />
        </svg>
      );
      break;

    case "tabnaut":
      mark = (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="3"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <line
            x1="3.5"
            y1="9"
            x2="20.5"
            y2="9"
            stroke="currentColor"
            strokeWidth={1.4}
            opacity="0.55"
          />
          <path
            d="M10.5 12.2l6 2.2-2.6 1.1-1.1 2.6-2.3-5.9z"
            fill="var(--ink)"
          />
        </svg>
      );
      break;

    case "tew":
      mark = (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5.5 10.5L6.5 5l3.8 2.8h3.4L17.5 5l1 5.5c.6 1 .9 2.1.9 3.3 0 3.2-3.3 5.2-7.4 5.2s-7.4-2-7.4-5.2c0-1.2.3-2.3.9-3.3z"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinejoin="round"
          />
          <circle cx="9.6" cy="13.2" r="1.1" fill="currentColor" />
          <circle cx="14.4" cy="13.2" r="1.1" fill="currentColor" />
        </svg>
      );
      break;

    default:
      mark = language ? (
        <TechBrandIcon name={language} />
      ) : (
        <span className="project-card-monogram">{getMonogram(title)}</span>
      );
      break;
  }

  return (
    <span className="project-card-icon" aria-hidden="true">
      {mark}
    </span>
  );
}
