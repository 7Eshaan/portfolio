"use client";

import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import Image from "next/image";
import {
  type FocusEvent as ReactFocusEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { TechBrandIcon } from "./TechBrandIcon";

export interface ProjectIndexItem {
  name: string;
  repoSlug: string;
  title: string;
  url: string;
  demo: string | null;
  description: string;
  language: string | null;
  tech: string[];
  stars: number;
  imageSrc: string | null;
  imageAlt: string;
  imageContain: boolean;
  imageUnoptimized: boolean;
}

const PREVIEW_WIDTH = 288;
const PREVIEW_HEIGHT = 224;
const VIEWPORT_PAD = 16;
const CURSOR_OFFSET_Y = 22;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function computePosition(clientX: number, clientY: number) {
  const maxX = Math.max(
    VIEWPORT_PAD,
    window.innerWidth - PREVIEW_WIDTH - VIEWPORT_PAD,
  );
  const x = clamp(clientX - PREVIEW_WIDTH / 2 + 12, VIEWPORT_PAD, maxX);
  const aboveY = clientY - PREVIEW_HEIGHT - CURSOR_OFFSET_Y;
  const maxY = Math.max(
    VIEWPORT_PAD,
    window.innerHeight - PREVIEW_HEIGHT - VIEWPORT_PAD,
  );
  const y = aboveY >= VIEWPORT_PAD ? aboveY : Math.min(clientY + 24, maxY);
  return { x, y };
}

export function ProjectsList({ items }: { items: ProjectIndexItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const reducedMotion = useReducedMotion() ?? false;

  const pillY = useMotionValue(0);
  const pillHeight = useMotionValue(0);
  const springPillY = useSpring(pillY, {
    stiffness: 460,
    damping: 36,
    mass: 0.65,
  });
  const springPillHeight = useSpring(pillHeight, {
    stiffness: 460,
    damping: 36,
    mass: 0.65,
  });

  const movePillTo = useCallback(
    (index: number, jump: boolean) => {
      const row = rowRefs.current[index];
      if (!row) return;
      const top = row.offsetTop;
      const height = row.offsetHeight;
      if (jump || reducedMotion) {
        pillY.jump(top);
        pillHeight.jump(height);
        springPillY.jump(top);
        springPillHeight.jump(height);
      } else {
        pillY.set(top);
        pillHeight.set(height);
      }
    },
    [pillY, pillHeight, springPillY, springPillHeight, reducedMotion],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const handleResize = () => movePillTo(activeIndex, true);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex, movePillTo]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 240, damping: 24, mass: 0.65 });
  const springY = useSpring(rawY, { stiffness: 240, damping: 24, mass: 0.65 });

  const xVelocity = useVelocity(springX);
  const rawRotate = useTransform(xVelocity, [-900, 0, 900], [-4, 0, 4]);
  const springRotate = useSpring(rawRotate, { stiffness: 260, damping: 24 });

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        setActiveIndex(null);
      }
    };

    const handleFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !el.contains(next)) {
        setActiveIndex(null);
      }
    };

    el.addEventListener("pointerleave", handlePointerLeave);
    el.addEventListener("focusout", handleFocusOut);
    return () => {
      el.removeEventListener("pointerleave", handlePointerLeave);
      el.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleScroll = () => setActiveIndex(null);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);

  const jumpTo = (x: number, y: number) => {
    rawX.set(x);
    rawY.set(y);
    springX.jump(x);
    springY.jump(y);
  };

  const handleRowPointerEnter = (
    index: number,
    event: ReactPointerEvent<HTMLAnchorElement>,
  ) => {
    if (event.pointerType === "touch") return;
    const { x, y } = computePosition(event.clientX, event.clientY);
    const entering = activeIndex === null;
    if (entering || reducedMotion) {
      jumpTo(x, y);
    } else {
      rawX.set(x);
      rawY.set(y);
    }
    movePillTo(index, entering);
    setActiveIndex(index);
  };

  const handleRowPointerMove = (
    event: ReactPointerEvent<HTMLAnchorElement>,
  ) => {
    if (event.pointerType === "touch") return;
    const { x, y } = computePosition(event.clientX, event.clientY);
    if (reducedMotion) {
      jumpTo(x, y);
    } else {
      rawX.set(x);
      rawY.set(y);
    }
  };

  const handleRowFocus = (
    index: number,
    event: ReactFocusEvent<HTMLAnchorElement>,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const { x, y } = computePosition(rect.left + rect.width * 0.55, rect.top);
    jumpTo(x, y);
    movePillTo(index, activeIndex === null);
    setActiveIndex(index);
  };

  const activeItem = activeIndex !== null ? (items[activeIndex] ?? null) : null;

  return (
    <div
      ref={listRef}
      className="projects-index"
      data-has-active={activeIndex !== null ? "true" : "false"}
    >
      <motion.span
        className="project-row-pill"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: activeIndex !== null ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0.08 : 0.14 }}
        style={{ y: springPillY, height: springPillHeight }}
      />
      {items.map((item, index) => {
        const isActive = activeIndex === index;
        const primaryLang = item.language ?? item.tech[0] ?? null;

        return (
          <a
            key={item.url}
            ref={(node) => {
              rowRefs.current[index] = node;
            }}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="project-row"
            data-active={isActive ? "true" : "false"}
            onPointerEnter={(event) => handleRowPointerEnter(index, event)}
            onPointerMove={handleRowPointerMove}
            onFocus={(event) => handleRowFocus(index, event)}
          >
            <span className="project-row-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="project-row-main">
              <h3 className="project-row-title">{item.title}</h3>
              <p className="project-row-desc">
                {item.description || "No description provided."}
              </p>
            </div>

            <div className="project-row-meta">
              {primaryLang && (
                <span className="project-row-lang">{primaryLang}</span>
              )}
              {item.stars > 0 && (
                <span className="project-row-stars">
                  <StarIcon
                    className="project-row-star-icon"
                    aria-hidden="true"
                  />
                  <span>{item.stars.toLocaleString("en-US")}</span>
                  <span className="sr-only">stars</span>
                </span>
              )}
              <ArrowUpRightIcon
                className="project-row-arrow"
                aria-hidden="true"
              />
            </div>
          </a>
        );
      })}

      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="project-floating-preview"
            aria-hidden="true"
            className="project-preview-floating"
            style={{ x: springX, y: springY }}
          >
            <motion.div
              className="project-preview-card"
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.88, y: 10 }
              }
              animate={
                reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.92, y: 6 }
              }
              transition={
                reducedMotion
                  ? { duration: 0.12 }
                  : {
                      opacity: { duration: 0.12, ease: "easeOut" },
                      scale: {
                        type: "spring",
                        stiffness: 340,
                        damping: 26,
                        mass: 0.7,
                      },
                      y: {
                        type: "spring",
                        stiffness: 340,
                        damping: 26,
                        mass: 0.7,
                      },
                    }
              }
              style={reducedMotion ? undefined : { rotate: springRotate }}
            >
              <div className="project-preview-stage">
                {items.map((item, idx) => (
                  <div
                    key={item.url}
                    className={
                      item.imageContain
                        ? "project-preview-layer project-preview-layer--contain"
                        : "project-preview-layer"
                    }
                    data-visible={idx === activeIndex ? "true" : "false"}
                  >
                    {item.imageSrc ? (
                      <div className="project-preview-media-box">
                        <Image
                          src={item.imageSrc}
                          alt=""
                          fill
                          unoptimized={item.imageUnoptimized}
                          sizes="276px"
                          draggable={false}
                          className={
                            item.imageContain
                              ? "project-preview-img project-preview-img--contain"
                              : "project-preview-img"
                          }
                        />
                      </div>
                    ) : (
                      <span className="project-preview-empty">
                        {item.title}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="project-preview-caption">
                {activeItem.tech.length > 0 ? (
                  <ul className="project-preview-tech list-none">
                    {activeItem.tech.map((lang) => (
                      <li key={lang} className="project-preview-tech-item">
                        <TechBrandIcon name={lang} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span />
                )}
                <span className="project-preview-slug">
                  {activeItem.repoSlug}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
