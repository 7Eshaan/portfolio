export function StackGlyph({ name }: { name: string }) {
  switch (name) {
    case "Go":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M3.2 9.4h4.5m-5.5 2.7h4.2m-3.6 2.7h3.8"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <path
            d="M15.8 7.5c-3.5 0-5.8 2.1-5.8 4.8 0 2.8 2.2 4.7 5.5 4.7 2.8 0 4.8-1.6 5.2-4.1h-4.7"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Rust":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="7.8"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeDasharray="2.5 1.8"
          />
          <circle
            cx="12"
            cy="12"
            r="5.2"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
          />
          <path
            d="M9.7 15V9h3.1a1.7 1.7 0 0 1 0 3.4H9.7m2.4 0 2.3 2.6"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Java":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M6 12h9.5v2.6a4.5 4.5 0 0 1-9 0V12zm9.5.8h1.8a1.9 1.9 0 0 1 0 3.8h-1.8M5 19.5h12"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 8.8c-.9-1.1.8-2.1 0-3.4M12.6 8.8c-.9-1.1.8-2.1 0-3.4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M7 10.5h4.8M9.4 10.5V17m7.5-5.6c-.5-.5-1.1-.7-1.9-.7-1.1 0-1.9.6-1.9 1.5s.7 1.3 2 1.6c1.4.4 2 .9 2 1.8 0 1-.9 1.7-2.2 1.7-.9 0-1.7-.3-2.2-.8"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Python":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3.5c-3.5 0-3.3 1.5-3.3 1.5v1.8h3.4v.6H7.3S4 7 4 10.8s2 3.6 2 3.6h1.3v-1.7s-.1-2 2-2h3.4s1.9 0 1.9-1.9V5.4s.3-1.9-2.6-1.9z"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.55}
            strokeLinejoin="round"
          />
          <path
            d="M12 20.5c3.5 0 3.3-1.5 3.3-1.5v-1.8H12v-.6h4.7S20 17 20 13.2s-2-3.6-2-3.6h-1.3v1.7s.1 2-2 2h-3.4s-1.9 0-1.9 1.9v3.4s-.3 1.9 2.6 1.9z"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.55}
            strokeLinejoin="round"
          />
          <circle cx="9.8" cy="5.6" r="0.8" fill="currentColor" />
          <circle cx="14.2" cy="18.4" r="0.8" fill="currentColor" />
        </svg>
      );
    case "C++":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M11.6 7.5A5.2 5.2 0 1 0 11.6 16.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.85}
            strokeLinecap="round"
          />
          <path
            d="M13.8 12h3.4m-1.7-1.7v3.4m3.1-1.7H22m-1.7-1.7v3.4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.55}
            strokeLinecap="round"
          />
        </svg>
      );
    case "Swift":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M19.8 15.8c.7 1.2.3 2.8-.6 3.7.1-.7 0-1.3-.5-1.8-.9-.9-2.7-.6-4.3.2-2.2 1.2-5.2.9-7.6-.7-2.4-1.6-3.8-4-4.2-6.4 1.7 1.6 3.9 2.7 6.2 2.9-1.9-1.6-3.6-3.6-4.7-5.9 1.9 1.3 4 2.5 6 3.2-1.3-1.6-2.4-3.4-3.1-5.3 2.2 1.8 4.6 3.4 7.1 4.3 1.3-2.4.7-5.3-1.1-7.2 3.2 1.6 5.5 4.9 5.5 8.8 0 1.6-.4 3-1.1 4.2z"
            fill="currentColor"
          />
        </svg>
      );
    case "Spring Boot":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <polygon
            points="12 2.5 20.5 7.2 20.5 16.8 12 21.5 3.5 16.8 3.5 7.2"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinejoin="round"
          />
          <path
            d="M12 7v4.5M8.8 9.2a4.6 4.6 0 1 0 6.4 0"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <polygon
            points="12 2.5 20.5 7.3 20.5 16.7 12 21.5 3.5 16.7 3.5 7.3"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinejoin="round"
          />
          <path
            d="M9.5 15V9.5l5 5.5V9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.55}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "MCP":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="6"
            cy="12"
            r="2.4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <circle
            cx="18"
            cy="6.5"
            r="2.4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <circle
            cx="18"
            cy="17.5"
            r="2.4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M8.2 11l7.6-3.5M8.2 13l7.6 3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <ellipse
            cx="12"
            cy="6.5"
            rx="7"
            ry="3"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
        </svg>
      );
    case "Redis":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 4L3.5 8 12 12l8.5-4L12 4zM3.5 12l8.5 4 8.5-4M3.5 16l8.5 4 8.5-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "MongoDB":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3c2.8 3.1 4.6 6.2 4.6 9.5 0 3.1-1.9 5.7-4.6 6.8-2.7-1.1-4.6-3.7-4.6-6.8C7.4 9.2 9.2 6.1 12 3z"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinejoin="round"
          />
          <line
            x1="12"
            y1="10"
            x2="12"
            y2="21"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M8.8 15.8V8.4l8.8 11M15.2 8.4v4.4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "React":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.45}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 6c-2.8 0-4.5 1.4-5.2 4.2 1-1.4 2.2-1.9 3.6-1.5.8.2 1.4.8 2 1.4 1 1 2.2 2.2 4.6 2.2 2.8 0 4.5-1.4 5.2-4.2-1 1.4-2.2 1.9-3.6 1.5-.8-.2-1.4-.8-2-1.4C15.6 7.2 14.4 6 12 6zM6.8 12.2C4 12.2 2.3 13.6 1.6 16.4c1-1.4 2.2-1.9 3.6-1.5.8.2 1.4.8 2 1.4 1 1 2.2 2.2 4.6 2.2 2.8 0 4.5-1.4 5.2-4.2-1 1.4-2.2 1.9-3.6 1.5-.8-.2-1.4-.8-2-1.4-1-1-2.2-2.2-4.6-2.2z"
            fill="currentColor"
          />
        </svg>
      );
    case "Svelte":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M19.3 4.3a5.1 5.1 0 0 0-7-.9L7.6 6.4a4.4 4.4 0 0 0-1.9 4.5 4.2 4.2 0 0 0 .5 1.3 4.6 4.6 0 0 0-.7 3.6 5.1 5.1 0 0 0 7.1 3.7l4.7-3a4.4 4.4 0 0 0 1.9-4.5 4.2 4.2 0 0 0-.5-1.3 4.6 4.6 0 0 0 .6-6.4zm-3.1 9.6-4.7 3a2.5 2.5 0 0 1-3.5-1.8 2.2 2.2 0 0 1 .1-1l.2-.5.4.3a5.4 5.4 0 0 0 1.8.8l.2.1v.2a.8.8 0 0 0 .3.6.8.8 0 0 0 1.1.1l4.7-3a.7.7 0 0 0 .3-.7.8.8 0 0 0-.5-.6l-2.3-.7a3.2 3.2 0 0 1-2.2-2.2 3.3 3.3 0 0 1 1.4-3.7l4.7-3a2.5 2.5 0 0 1 3.5 1.8 2.2 2.2 0 0 1-.1 1l-.2.5-.4-.3a5.4 5.4 0 0 0-1.8-.8l-.2-.1V8a.8.8 0 0 0-.3-.6.8.8 0 0 0-1.1-.1l-4.7 3a.7.7 0 0 0-.3.7.8.8 0 0 0 .5.6l2.3.7a3.2 3.2 0 0 1 2.2 2.2 3.3 3.3 0 0 1-1.3 3.4z"
            fill="currentColor"
          />
        </svg>
      );
    case "GPUI":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <rect
            x="8"
            y="8"
            width="8"
            height="8"
            rx="1.2"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
          />
          <path
            d="M12 1.8v2.2M12 20v2.2M1.8 12H4M20 12h2.2"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        </svg>
      );
    case "Docker":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M13 7h2.5v2.5H13V7zm-3.2 0h2.5v2.5H9.8V7zm-3.2 0h2.5v2.5H6.6V7zm3.2 3.2h2.5v2.5H9.8v-2.5zm-3.2 0h2.5v2.5H6.6v-2.5zm-3.2 0h2.5v2.5H3.4v-2.5zm9.6 0h2.5v2.5H13v-2.5zm0-6.4h2.5v2.5H13V3.8zm8.6 7.5c-.6-.4-1.8-.5-2.7-.3-.2-1.2-.9-2.2-1.9-2.9l-.4-.3-.3.4c-.5.8-.7 1.9-.4 2.9.2.6.5 1.1 1 1.5-.5.3-1.2.4-1.8.4H2.1l-.1.7c-.2 2.2.4 4.3 1.7 5.8 1.5 1.6 3.7 2.4 6.4 2.4 5.9 0 10.3-2.7 12.4-7.7.9 0 2.7.1 3.7-1.7.1-.1.3-.5.4-.7l-.3-.3-.7-.2z"
            fill="currentColor"
          />
        </svg>
      );
    case "Git":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="7"
            cy="6.5"
            r="2.2"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <circle
            cx="7"
            cy="17.5"
            r="2.2"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <circle
            cx="17"
            cy="9.5"
            r="2.2"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M7 8.7v6.6M7 13.5c0-2.4 10-1.6 10-1.8"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
          />
        </svg>
      );
    case "Postman":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M9.2 14.8l6.4-6.4M12.2 8.4h3.4v3.4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <span className="font-mono text-[11px] font-medium">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
