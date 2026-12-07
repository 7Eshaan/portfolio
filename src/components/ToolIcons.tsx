import type { ToolId } from "@/lib/portfolio";

export function ToolGraphic({ id }: { id: ToolId }) {
  switch (id) {
    case "vercel":
      return (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <polygon points="12 4 21 20 3 20" />
        </svg>
      );
    case "nextjs":
      return (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15V9l6 7.5V9" />
        </svg>
      );
    case "react":
      return (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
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
    case "tailwindcss":
      return (
        <>
          <svg
            width={20}
            height={14}
            viewBox="0 0 24 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2C8.8 2 6.8 3.6 6 6.8c1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 3.4 15 2 12 2zM6 9.2C2.8 9.2.8 10.8 0 14c1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.5-2.6-5.5-2.6z" />
          </svg>
          <span className="tool-wordmark mt-[2px] text-[14px] font-medium">
            tailwindcss
          </span>
        </>
      );
    case "typescript":
      return (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <text
            x="12"
            y="17"
            textAnchor="middle"
            fill="#111111"
            fontFamily="Inter, sans-serif"
            fontSize="10"
            fontWeight="700"
          >
            TS
          </text>
        </svg>
      );
    case "prismic":
      return (
        <span className="tool-wordmark text-[17px] font-bold">prismic</span>
      );
    case "supabase":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2" />
        </svg>
      );
    case "prisma":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 3 20 18 11 21 4 16 12 3" />
          <line x1="12" y1="3" x2="11" y2="21" />
        </svg>
      );
    case "mongodb":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2c3 4 5 7.5 5 11.5 0 3.2-2 5.6-4.5 6.3V22h-1v-2.2C9 19.1 7 16.7 7 13.5 7 9.5 9 6 12 2z" />
        </svg>
      );
    case "figma":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden="true"
        >
          <rect x="7" y="3" width="5" height="6" rx="2.5" />
          <rect x="12" y="3" width="5" height="6" rx="2.5" />
          <rect x="7" y="9" width="5" height="6" rx="2.5" />
          <circle cx="14.5" cy="12" r="2.5" />
          <path d="M7 17.5A2.5 2.5 0 0 1 9.5 15H12v2.5a2.5 2.5 0 0 1-5 0z" />
        </svg>
      );
    case "git":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="12" r="2" />
          <line x1="7" y1="8" x2="7" y2="16" />
          <path d="M7 8c0 4 10 0 10 2" />
        </svg>
      );
    case "github":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.86 8.37 6.84 9.73.5.09.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9v2.81c0 .27.18.58.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case "docker":
      return (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="10" width="3" height="3" />
          <rect x="8" y="10" width="3" height="3" />
          <rect x="12" y="10" width="3" height="3" />
          <rect x="8" y="6" width="3" height="3" />
          <path d="M2 14h16c1.5 0 3-1 3.5-2.5-.8-.5-2-.3-2.5.2" />
        </svg>
      );
    case "openai":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
        </svg>
      );
    case "slidesgo":
      return (
        <>
          <svg
            width={18}
            height={14}
            viewBox="0 0 24 18"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden="true"
          >
            <polygon points="12 2 22 6 12 10 2 6 12 2" />
            <polyline points="2 10 12 14 22 10" />
            <polyline points="2 14 12 18 22 14" />
          </svg>
          <span className="tool-wordmark mt-[2px] text-[15px] font-medium">
            SlidesGo
          </span>
        </>
      );
    case "javascript":
      return (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <text
            x="12"
            y="17"
            textAnchor="middle"
            fill="#111111"
            fontFamily="Inter, sans-serif"
            fontSize="10"
            fontWeight="700"
          >
            JS
          </text>
        </svg>
      );
    case "nodejs":
      return (
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontFamily="Inter, sans-serif"
            fontSize="6.5"
            fontWeight="700"
          >
            node
          </text>
        </svg>
      );
    case "angular":
      return (
        <svg
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 2 21 6 19 18 12 22 5 18 3 6 12 2" />
          <polyline points="8 16 12 7 16 16" />
          <line x1="9.5" y1="13" x2="14.5" y2="13" />
        </svg>
      );
  }
}
