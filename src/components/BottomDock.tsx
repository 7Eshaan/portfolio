"use client";

import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  FileTextIcon,
  FolderGit2Icon,
  Gamepad2Icon,
  GitPullRequestIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  SparklesIcon,
  StarIcon,
  UserIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { SocialLink } from "@/lib/portfolio";

export interface DockProjectItem {
  title: string;
  url: string;
  language: string | null;
  stars: number;
}

export interface DockPrItem {
  title: string;
  url: string;
  repo: string;
  mergedAt: string;
  additions: number;
  deletions: number;
}

export interface DockActivityData {
  totalContributions: number;
  weeklyBars: Array<{ count: number; intensity: number }>;
  prCount: number;
  totalAdditions: number;
  totalDeletions: number;
}

interface BottomDockProps {
  username: string;
  email: string;
  resumeHref: string;
  socialLinks: readonly SocialLink[];
  projects: DockProjectItem[];
  prs: DockPrItem[];
  activity: DockActivityData;
}

type TabId = "menu" | "projects" | "oss" | "activity" | "connect";

function DockTabGlyph({ id }: { id: TabId }) {
  switch (id) {
    case "menu":
      return (
        <svg
          viewBox="0 0 24 24"
          className="bdock-tab-icon"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M11.3 2.3a1.1 1.1 0 0 1 1.4 0l8 6.8a2 2 0 0 1 .7 1.5V19a3 3 0 0 1-3 3H5.6a3 3 0 0 1-3-3v-8.4a2 2 0 0 1 .7-1.5l8-6.8Z" />
        </svg>
      );
    case "projects":
      return (
        <svg
          viewBox="0 0 24 24"
          className="bdock-tab-icon"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 7a3 3 0 0 1 3-3h3.2a2.5 2.5 0 0 1 1.8.8l1.2 1.2H18a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7Z" />
        </svg>
      );
    case "oss":
      return (
        <svg
          viewBox="0 0 24 24"
          className="bdock-tab-icon"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="6" cy="5.5" r="3" />
          <circle cx="6" cy="18.5" r="3" />
          <circle cx="18" cy="18.5" r="3" />
          <rect x="4.75" y="7" width="2.5" height="10" rx="1.25" />
          <path
            d="M18 16.5V10a4 4 0 0 0-4-4h-2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M13.5 3.5 11 6l2.5 2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "activity":
      return (
        <svg
          viewBox="0 0 24 24"
          className="bdock-tab-icon"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="3" y="11" width="4.5" height="10" rx="2" />
          <rect x="9.75" y="4" width="4.5" height="17" rx="2" />
          <rect x="16.5" y="8" width="4.5" height="13" rx="2" />
        </svg>
      );
    case "connect":
      return (
        <svg
          viewBox="0 0 24 24"
          className="bdock-tab-icon"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.4 2.6a1.5 1.5 0 0 0-1.57-.35L3.3 8.1a1.5 1.5 0 0 0-.1 2.8l6.4 2.5 2.5 6.4a1.5 1.5 0 0 0 2.8-.1l5.85-16.53a1.5 1.5 0 0 0-.35-1.57Z" />
        </svg>
      );
  }
}

interface TabDef {
  id: TabId;
  label: string;
}

const TABS: readonly TabDef[] = [
  { id: "menu", label: "Menu" },
  { id: "projects", label: "Projects" },
  { id: "oss", label: "OSS" },
  { id: "activity", label: "Activity" },
  { id: "connect", label: "Connect" },
] as const;

const MENU_LINKS = [
  { label: "Home", href: "#top", icon: HomeIcon },
  { label: "About", href: "#about", icon: UserIcon },
  { label: "Projects", href: "#projects", icon: FolderGit2Icon },
  { label: "Tech Stack", href: "#tech-stack", icon: LayersIcon },
  { label: "Contributions", href: "#contributions", icon: SparklesIcon },
  { label: "Open Source", href: "#open-source", icon: GitPullRequestIcon },
  { label: "Games", href: "#games", icon: Gamepad2Icon },
  { label: "Contact", href: "#contact", icon: MailIcon },
] as const;

const COLLAPSED_WIDTH = 186;
const COLLAPSED_HEIGHT = 44;
const EXPANDED_MAX_WIDTH = 280;
const BAR_CLEARANCE = 44;
const DIFF_BAR_COUNT = 28;

const MORPH_SPRING = {
  type: "spring" as const,
  stiffness: 350,
  damping: 31,
  mass: 0.85,
};

const PILL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.72,
};

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function formatCompactCount(count: number): string {
  if (count >= 1000) {
    const k = count / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return String(count);
}

function SocialGlyph({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("github")) {
    return (
      <svg
        viewBox="0 0 438.549 438.549"
        aria-hidden="true"
        className="size-[15px] shrink-0"
      >
        <path
          fill="currentColor"
          d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8-33.598-19.607-70.277-29.408-110.063-29.408-39.781 0-76.472 9.804-110.063 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.854 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.419-1.996 2.475-2.282 3.711-5.14 3.711-8.562 0-.571-.049-5.708-.144-15.417a2549.81 2549.81 0 01-.144-25.406l-6.567 1.136c-4.187.767-9.469 1.092-15.846 1-6.374-.089-12.991-.757-19.842-1.999-6.854-1.231-13.229-4.086-19.13-8.559-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.899-9.233-8.992-14.559-4.093-5.331-8.232-8.945-12.419-10.848l-1.999-1.431c-1.332-.951-2.568-2.098-3.711-3.429-1.142-1.331-1.997-2.663-2.568-3.997-.572-1.335-.098-2.43 1.427-3.289 1.525-.859 4.281-1.276 8.28-1.276l5.708.853c3.807.763 8.516 3.042 14.133 6.851 5.614 3.806 10.229 8.754 13.846 14.842 4.38 7.806 9.657 13.754 15.846 17.847 6.184 4.093 12.419 6.136 18.699 6.136 6.28 0 11.704-.476 16.274-1.423 4.565-.952 8.848-2.383 12.847-4.285 1.713-12.758 6.377-22.559 13.988-29.41-10.848-1.14-20.601-2.857-29.264-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.979-3.901-12.374-5.852-26.648-5.852-42.826 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.379-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.283 18.794 7.952 23.84 10.994 5.046 3.041 9.089 5.618 12.135 7.708 17.705-4.947 35.976-7.421 54.818-7.421s37.117 2.474 54.823 7.421l10.849-6.849c7.419-4.57 16.18-8.758 26.262-12.565 10.088-3.805 17.802-4.853 23.134-3.138 8.562 21.509 9.325 40.922 2.279 58.24 15.036 16.18 22.559 35.787 22.559 58.817 0 16.178-1.958 30.497-5.853 42.966-3.9 12.471-8.941 22.457-15.125 29.979-6.191 7.521-13.901 13.85-23.131 18.986-9.232 5.14-18.182 8.85-26.84 11.136-8.662 2.286-18.415 4.004-29.263 5.146 9.894 8.562 14.842 22.077 14.842 40.539v60.237c0 3.422 1.19 6.279 3.572 8.562 2.379 2.279 6.136 2.95 11.276 1.995 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.161 41.825-81.126 41.825-128.906-.01-39.771-9.818-76.454-29.414-110.049z"
        />
      </svg>
    );
  }
  if (key.includes("linkedin")) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-[15px] shrink-0"
      >
        <path
          fill="currentColor"
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.063 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.063zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[15px] shrink-0"
    >
      <path
        fill="currentColor"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  );
}

export function BottomDock({
  username,
  email,
  resumeHref,
  socialLinks,
  projects,
  prs,
  activity,
}: BottomDockProps) {
  const [activeTab, setActiveTab] = useState<TabId | null>(null);
  const [direction, setDirection] = useState(1);
  const [panelHeight, setPanelHeight] = useState(0);
  const [copied, setCopied] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion() ?? false;

  const isOpen = activeTab !== null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  function cancelClose() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function scheduleClose() {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setActiveTab(null);
      closeTimerRef.current = null;
    }, 120);
  }

  function openTab(id: TabId) {
    cancelClose();
    if (activeTab === id) return;
    if (activeTab !== null) {
      const prevIdx = TABS.findIndex((t) => t.id === activeTab);
      const nextIdx = TABS.findIndex((t) => t.id === id);
      setDirection(nextIdx >= prevIdx ? 1 : -1);
    }
    setActiveTab(id);
  }

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setActiveTab(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveTab(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure height whenever the active tab changes
  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const update = () => setPanelHeight(el.offsetHeight);
    update();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab]);

  function handleTabClick(id: TabId) {
    cancelClose();
    if (activeTab === id) {
      setActiveTab(null);
      return;
    }
    openTab(id);
  }

  function handleCopyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(email);
      }
    } catch {
      // Clipboard API unavailable
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1400);
  }

  const targetWidth = isOpen ? EXPANDED_MAX_WIDTH : COLLAPSED_WIDTH;
  const targetHeight = isOpen
    ? Math.max(COLLAPSED_HEIGHT, panelHeight + BAR_CLEARANCE)
    : COLLAPSED_HEIGHT;

  const totalChanged = activity.totalAdditions + activity.totalDeletions;
  const greenBarCount =
    totalChanged === 0
      ? 0
      : activity.totalDeletions === 0
        ? DIFF_BAR_COUNT
        : Math.max(
            1,
            Math.min(
              DIFF_BAR_COUNT - 1,
              Math.round(
                (activity.totalAdditions / totalChanged) * DIFF_BAR_COUNT,
              ),
            ),
          );

  const renderPanelContent = (tab: TabId) => {
    switch (tab) {
      case "menu":
        return (
          <nav className="bdock-list" aria-label="Page sections">
            {MENU_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="bdock-row"
                  onClick={() => setActiveTab(null)}
                >
                  <span className="bdock-row-left">
                    <Icon className="bdock-row-icon" aria-hidden="true" />
                    <span className="bdock-row-label">{item.label}</span>
                  </span>
                  <ChevronRightIcon
                    className="bdock-row-chevron"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>
        );

      case "projects":
        return (
          <div className="bdock-scroll-wrap">
            {projects.length > 0 ? (
              <div className="bdock-scroll bdock-list">
                {projects.map((project) => (
                  <a
                    key={project.url}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="bdock-row"
                  >
                    <span className="bdock-row-left min-w-0">
                      <span className="bdock-row-label truncate">
                        {project.title}
                      </span>
                    </span>
                    <span className="bdock-row-meta">
                      {project.stars > 0 ? (
                        <span className="bdock-star">
                          <StarIcon
                            className="bdock-star-icon"
                            aria-hidden="true"
                          />
                          {project.stars}
                        </span>
                      ) : (
                        project.language && (
                          <span className="bdock-muted-mono">
                            {project.language}
                          </span>
                        )
                      )}
                      <span className="bdock-pulse-dot" aria-hidden="true">
                        <span className="bdock-pulse-ring" />
                      </span>
                    </span>
                  </a>
                ))}
                <a
                  href={`https://github.com/${username}?tab=repositories`}
                  target="_blank"
                  rel="noreferrer"
                  className="bdock-row bdock-row--subtle"
                >
                  <span className="bdock-row-label">View all repositories</span>
                  <ArrowUpRightIcon
                    className="bdock-row-chevron"
                    aria-hidden="true"
                  />
                </a>
              </div>
            ) : (
              <p className="bdock-empty">No pinned projects loaded.</p>
            )}
          </div>
        );

      case "oss":
        return (
          <div className="bdock-scroll-wrap">
            {prs.length > 0 ? (
              <div className="bdock-scroll bdock-timeline">
                {prs.map((pr, index) => (
                  <a
                    key={pr.url}
                    href={pr.url}
                    target="_blank"
                    rel="noreferrer"
                    className="bdock-tl-row"
                  >
                    <span className="bdock-tl-track" aria-hidden="true">
                      <span className="bdock-tl-node" />
                      {index < prs.length - 1 && (
                        <span className="bdock-tl-line" />
                      )}
                    </span>
                    <span className="bdock-tl-body">
                      <span className="bdock-tl-title">{pr.title}</span>
                      <span className="bdock-tl-repo">{pr.repo}</span>
                    </span>
                    <span className="bdock-tl-meta">
                      <time dateTime={pr.mergedAt} className="bdock-muted-mono">
                        {formatShortDate(pr.mergedAt)}
                      </time>
                      <span
                        className="bdock-pulse-dot bdock-pulse-dot--oss"
                        aria-hidden="true"
                      >
                        <span className="bdock-pulse-ring" />
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <p className="bdock-empty">No merged pull requests loaded.</p>
            )}
          </div>
        );

      case "activity":
        return (
          <div className="bdock-activity">
            <div className="bdock-meter">
              <div className="bdock-meter-head">
                <span className="bdock-meter-title">Contributions</span>
                <span className="bdock-meter-status bdock-meter-status--green">
                  {activity.totalContributions.toLocaleString("en-US")} / yr
                </span>
              </div>
              <div className="bdock-bars" aria-hidden="true">
                {activity.weeklyBars.map((bar, idx) => (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: fixed 28-slot trailing bar chart
                    key={`wk-${idx}`}
                    className="bdock-meter-bar"
                    style={{
                      backgroundColor:
                        bar.count > 0
                          ? `color-mix(in srgb, var(--contrib-3) ${Math.round(32 + bar.intensity * 68)}%, transparent)`
                          : "var(--dock-bar-empty)",
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="bdock-meter">
              <div className="bdock-meter-head">
                <span className="bdock-meter-title">
                  Merged PRs ({activity.prCount})
                </span>
                <span className="bdock-meter-status">
                  <span className="bdock-add-text">
                    +{formatCompactCount(activity.totalAdditions)}
                  </span>{" "}
                  <span className="bdock-del-text">
                    -{formatCompactCount(activity.totalDeletions)}
                  </span>
                </span>
              </div>
              <div className="bdock-bars" aria-hidden="true">
                {Array.from({ length: DIFF_BAR_COUNT }, (_, idx) => {
                  const isEmpty = totalChanged === 0;
                  const isAdd = !isEmpty && idx < greenBarCount;
                  return (
                    <span
                      // biome-ignore lint/suspicious/noArrayIndexKey: fixed 28-slot diff proportion bar chart
                      key={`pr-${idx}`}
                      className="bdock-meter-bar"
                      style={{
                        backgroundColor: isEmpty
                          ? "var(--dock-bar-empty)"
                          : isAdd
                            ? "var(--oss-block-add)"
                            : "var(--oss-block-del)",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        );

      case "connect":
        return (
          <div className="bdock-list">
            <button
              type="button"
              className="bdock-row"
              onClick={handleCopyEmail}
            >
              <span className="bdock-row-left min-w-0">
                {copied ? (
                  <CheckIcon
                    className="bdock-row-icon"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  />
                ) : (
                  <CopyIcon className="bdock-row-icon" aria-hidden="true" />
                )}
                <span className="bdock-row-label truncate">
                  {copied ? "Copied email" : email}
                </span>
              </span>
              <span className="bdock-muted-mono">
                {copied ? "done" : "copy"}
              </span>
            </button>

            <a
              href={resumeHref}
              target="_blank"
              rel="noreferrer"
              className="bdock-row"
            >
              <span className="bdock-row-left">
                <FileTextIcon className="bdock-row-icon" aria-hidden="true" />
                <span className="bdock-row-label">Resume (PDF)</span>
              </span>
              <ArrowUpRightIcon
                className="bdock-row-chevron"
                aria-hidden="true"
              />
            </a>

            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="bdock-row"
              >
                <span className="bdock-row-left">
                  <span className="bdock-row-icon">
                    <SocialGlyph label={social.label} />
                  </span>
                  <span className="bdock-row-label">{social.label}</span>
                </span>
                <ArrowUpRightIcon
                  className="bdock-row-chevron"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="bdock-anchor">
      <motion.div
        ref={rootRef}
        className="bdock-shell"
        data-open={isOpen ? "true" : "false"}
        initial={false}
        animate={{
          width: targetWidth,
          height: targetHeight,
        }}
        transition={reducedMotion ? { duration: 0 } : MORPH_SPRING}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") cancelClose();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") scheduleClose();
        }}
      >
        <AnimatePresence initial={false}>
          {activeTab && (
            <motion.div
              key="bdock-panel-stage"
              className="bdock-panel-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.14 }}
            >
              <div ref={measureRef} className="bdock-panel-measure">
                <AnimatePresence
                  mode="popLayout"
                  initial={false}
                  custom={direction}
                >
                  <motion.div
                    key={activeTab}
                    role="tabpanel"
                    id={`bdock-panel-${activeTab}`}
                    aria-labelledby={`bdock-tab-${activeTab}`}
                    custom={direction}
                    variants={{
                      enter: (dir: number) =>
                        reducedMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              x: dir * 22,
                              filter: "blur(4px)",
                            },
                      center: {
                        opacity: 1,
                        x: 0,
                        filter: "blur(0px)",
                      },
                      exit: (dir: number) =>
                        reducedMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              x: dir * -18,
                              filter: "blur(3px)",
                            },
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={
                      reducedMotion
                        ? { duration: 0.08 }
                        : {
                            x: {
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                              mass: 0.72,
                            },
                            opacity: { duration: 0.18, ease: "easeOut" },
                            filter: { duration: 0.2, ease: "easeOut" },
                          }
                    }
                    className="bdock-panel-inner"
                  >
                    {renderPanelContent(activeTab)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="bdock-bar" role="tablist" aria-label="Quick dock">
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                id={`bdock-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-expanded={selected}
                aria-controls={`bdock-panel-${tab.id}`}
                aria-label={tab.label}
                className="bdock-tab"
                data-active={selected ? "true" : "false"}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") openTab(tab.id);
                }}
                onClick={() => handleTabClick(tab.id)}
                layout={!reducedMotion}
                transition={reducedMotion ? { duration: 0 } : PILL_SPRING}
              >
                {selected && (
                  <motion.span
                    layoutId="bdock-active-pill"
                    className="bdock-tab-pill"
                    aria-hidden="true"
                    transition={reducedMotion ? { duration: 0 } : PILL_SPRING}
                  />
                )}
                <DockTabGlyph id={tab.id} />
                <motion.span
                  className="bdock-tab-label-wrap"
                  initial={false}
                  animate={
                    selected
                      ? { width: "auto", opacity: 1, marginLeft: 6 }
                      : { width: 0, opacity: 0, marginLeft: 0 }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : selected
                        ? {
                            width: PILL_SPRING,
                            marginLeft: PILL_SPRING,
                            opacity: { duration: 0.16, delay: 0.06 },
                          }
                        : {
                            width: { duration: 0.16, ease: "easeInOut" },
                            marginLeft: { duration: 0.16, ease: "easeInOut" },
                            opacity: { duration: 0.08 },
                          }
                  }
                  aria-hidden={!selected}
                >
                  <span className="bdock-tab-label">{tab.label}</span>
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
