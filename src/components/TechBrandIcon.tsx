export function TechBrandIcon({ name }: { name: string }) {
  switch (name) {
    case "TypeScript":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M13.5 11.2h-2.7V19H8.8v-7.8H6.1V9.5h7.4v1.7zm1.4 5.7c.6.4 1.4.7 2.2.7.9 0 1.4-.3 1.4-.9 0-.5-.4-.8-1.5-1.2-1.5-.5-2.3-1.2-2.3-2.5 0-1.5 1.2-2.6 3.1-2.6.9 0 1.7.2 2.2.5l-.5 1.6c-.4-.2-1-.4-1.7-.4-.8 0-1.2.3-1.2.8 0 .5.4.8 1.5 1.2 1.6.6 2.3 1.3 2.3 2.6 0 1.6-1.2 2.7-3.4 2.7-1 0-2-.3-2.6-.7l.5-1.8z"
            fill="#0b0b0b"
          />
        </svg>
      );
    case "JavaScript":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M11.6 16.4c0 1.8-1 2.7-2.6 2.7-.9 0-1.6-.3-2-.9l1.3-.9c.2.4.5.6.8.6.5 0 .7-.2.7-.9V10h1.8v6.4zm2.4.5c.6.4 1.3.7 2.1.7.8 0 1.3-.3 1.3-.8 0-.5-.4-.8-1.4-1.2-1.4-.5-2.2-1.2-2.2-2.5 0-1.5 1.1-2.5 3-2.5.9 0 1.6.2 2.1.5l-.5 1.5c-.4-.2-1-.4-1.6-.4-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1.1 1.5.5 2.2 1.3 2.2 2.6 0 1.6-1.2 2.6-3.3 2.6-1 0-1.9-.3-2.5-.7l.5-1.6z"
            fill="#0b0b0b"
          />
        </svg>
      );
    case "Go":
      return (
        <svg
          width={20}
          height={18}
          viewBox="0 0 28 20"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="0.5" y="1" width="27" height="18" rx="4" fill="#00ADD8" />
          <text
            x="14"
            y="14"
            textAnchor="middle"
            fill="#0b0b0b"
            fontFamily="Inter, sans-serif"
            fontSize="10.5"
            fontWeight="800"
            letterSpacing="-0.5"
          >
            GO
          </text>
        </svg>
      );
    case "Svelte":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M19.3 4.3a5.1 5.1 0 0 0-7-.9L7.6 6.4a4.4 4.4 0 0 0-1.9 4.5 4.2 4.2 0 0 0 .5 1.3 4.6 4.6 0 0 0-.7 3.6 5.1 5.1 0 0 0 7.1 3.7l4.7-3a4.4 4.4 0 0 0 1.9-4.5 4.2 4.2 0 0 0-.5-1.3 4.6 4.6 0 0 0 .6-6.4zm-3.1 9.6-4.7 3a2.5 2.5 0 0 1-3.5-1.8 2.2 2.2 0 0 1 .1-1l.2-.5.4.3a5.4 5.4 0 0 0 1.8.8l.2.1v.2a.8.8 0 0 0 .3.6.8.8 0 0 0 1.1.1l4.7-3a.7.7 0 0 0 .3-.7.8.8 0 0 0-.5-.6l-2.3-.7a3.2 3.2 0 0 1-2.2-2.2 3.3 3.3 0 0 1 1.4-3.7l4.7-3a2.5 2.5 0 0 1 3.5 1.8 2.2 2.2 0 0 1-.1 1l-.2.5-.4-.3a5.4 5.4 0 0 0-1.8-.8l-.2-.1V8a.8.8 0 0 0-.3-.6.8.8 0 0 0-1.1-.1l-4.7 3a.7.7 0 0 0-.3.7.8.8 0 0 0 .5.6l2.3.7a3.2 3.2 0 0 1 2.2 2.2 3.3 3.3 0 0 1-1.3 3.4z"
            fill="#FF3E00"
          />
        </svg>
      );
    case "CSS":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#264DE4" />
          <path d="M12 4.5v15l5.2-1.6L18.4 4.5H12z" fill="#2965F1" />
          <path
            d="M7.5 8h9l-.3 2.5H12v2h4l-.4 3.5-3.6 1-3.6-1-.2-2h2l.1.8 1.7.5 1.7-.5.2-1.8H8l-.5-5z"
            fill="#fff"
          />
        </svg>
      );
    case "HTML":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.6L18.4 4.5H12z" fill="#EF652A" />
          <path
            d="M7.5 7.5h9l-.2 2.2H9.8l.2 2h6.1l-.5 4.6-3.6 1-3.6-1-.2-2.4h2.1l.1 1 1.6.4 1.6-.4.2-1.8H8l-.5-6.6z"
            fill="#fff"
          />
        </svg>
      );
    case "Docker":
      return (
        <svg
          width={19}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M13 7h2.5v2.5H13V7zm-3.2 0h2.5v2.5H9.8V7zm-3.2 0h2.5v2.5H6.6V7zm3.2 3.2h2.5v2.5H9.8v-2.5zm-3.2 0h2.5v2.5H6.6v-2.5zm-3.2 0h2.5v2.5H3.4v-2.5zm9.6 0h2.5v2.5H13v-2.5zm0-6.4h2.5v2.5H13V3.8zm8.6 7.5c-.6-.4-1.8-.5-2.7-.3-.2-1.2-.9-2.2-1.9-2.9l-.4-.3-.3.4c-.5.8-.7 1.9-.4 2.9.2.6.5 1.1 1 1.5-.5.3-1.2.4-1.8.4H2.1l-.1.7c-.2 2.2.4 4.3 1.7 5.8 1.5 1.6 3.7 2.4 6.4 2.4 5.9 0 10.3-2.7 12.4-7.7.9 0 2.7.1 3.7-1.7.1-.1.3-.5.4-.7l-.3-.3-.7-.2z"
            fill="#2496ED"
          />
        </svg>
      );
    case "Shell":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="3.5"
            fill="#181818"
            stroke="#4EAA25"
            strokeWidth={1.6}
          />
          <path
            d="M7 9l3.5 3L7 15m5.5 0H17"
            fill="none"
            stroke="#4EAA25"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "PowerShell":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M4.5 4h16.2a1.3 1.3 0 0 1 1.3 1.6l-2.6 13a1.5 1.5 0 0 1-1.5 1.2H2.5a1.2 1.2 0 0 1-1.2-1.5l2.6-13A1.5 1.5 0 0 1 4.5 4z"
            fill="#5391FE"
          />
          <path
            d="M7.8 8.5l4.5 3.5-5.3 3.5m5.2 1h3.5"
            fill="none"
            stroke="#fff"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Python":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M11.9 3c-4 0-3.8 1.7-3.8 1.7v1.8h3.9v.6H6.5S4 6.8 4 10.8s2.2 3.8 2.2 3.8h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2.1V5.2S15.9 3 11.9 3zM9.8 4.4a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c4 0 3.8-1.7 3.8-1.7v-1.8H12v-.6h5.5S20 17.2 20 13.2s-2.2-3.8-2.2-3.8h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2.1v3.3S8.1 21 12.1 21zm2.1-1.4a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
            fill="#FFD43B"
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
          stroke="#61DAFB"
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="12" cy="12" r="2" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <polygon
            points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"
            fill="none"
            stroke="#5FA04E"
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#5FA04E"
            fontFamily="Inter, sans-serif"
            fontSize="6.5"
            fontWeight="700"
          >
            JS
          </text>
        </svg>
      );
    case "Rust":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="none"
            stroke="#DEA584"
            strokeWidth={2}
          />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#DEA584"
            fontFamily="Inter, sans-serif"
            fontSize="10"
            fontWeight="700"
          >
            R
          </text>
        </svg>
      );
    case "Swift":
      return (
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect width="24" height="24" rx="5" fill="#F05138" />
          <path
            d="M17.9 15.1c.6 1 .2 2.4-.5 3.1.1-.6 0-1.1-.4-1.5-.8-.8-2.3-.5-3.6.2-1.8 1-4.3.7-6.3-.6-2-1.3-3.2-3.3-3.5-5.3 1.4 1.3 3.2 2.2 5.1 2.4-1.6-1.3-3-3-3.9-4.9 1.6 1.1 3.3 2.1 5 2.7-1.1-1.3-2-2.8-2.6-4.4 1.8 1.5 3.8 2.8 5.9 3.6 1.1-2 .6-4.4-.9-6 2.7 1.3 4.6 4.1 4.6 7.3 0 1.3-.3 2.5-.9 3.4z"
            fill="#fff"
          />
        </svg>
      );
    default:
      return (
        <span className="inline-flex h-[18px] items-center rounded border border-[var(--rule)] bg-[var(--fill-tag)] px-1.5 font-mono text-[10px] text-[var(--muted-light)]">
          {name}
        </span>
      );
  }
}
