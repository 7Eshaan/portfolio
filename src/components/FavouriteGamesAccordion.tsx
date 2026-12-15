"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FavoriteGame } from "@/lib/portfolio";

interface FavouriteGamesAccordionProps {
  games: readonly FavoriteGame[];
  /** 0-100: relative expansion of the hovered poster. */
  open?: number;
  /** 0-100: how much immediate neighbors grow with the hovered poster. */
  reach?: number;
  /** 0-100: spring bounciness (0 = pure glide, 100 = subtle overshoot). */
  bounce?: number;
  /** Gap between posters in px (0-20). */
  gap?: number;
}

const COLLAPSED_WEIGHT = 1;
const OPEN_WEIGHT_SCALE = 0.048;
const REACH_WEIGHT_SCALE = 0.0185;
const REACH_FALLOFF_STEPS = 2;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function FavouriteGamesAccordion({
  games,
  open = 55,
  reach = 35,
  bounce = 10,
  gap = 8,
}: FavouriteGamesAccordionProps) {
  const [active, setActive] = useState<number | null>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;

  const safeOpen = clamp(open, 0, 100);
  const safeReach = clamp(reach, 0, 100);
  const safeBounce = clamp(bounce, 0, 100);
  const spacing = clamp(gap, 0, 20);

  const activeWeight = Math.max(COLLAPSED_WEIGHT, safeOpen * OPEN_WEIGHT_SCALE);

  const transition = useMemo(
    () =>
      reducedMotion
        ? { duration: 0 }
        : {
            type: "spring" as const,
            stiffness: 200,
            damping: 30 - (safeBounce / 100) * 12,
            mass: 1,
          },
    [reducedMotion, safeBounce],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        setActive(null);
      }
    };

    const handleFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !el.contains(next)) {
        setActive(null);
      }
    };

    el.addEventListener("pointerleave", handlePointerLeave);
    el.addEventListener("focusout", handleFocusOut);
    return () => {
      el.removeEventListener("pointerleave", handlePointerLeave);
      el.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  if (games.length === 0) return null;

  return (
    <div
      ref={containerRef}
      className="games-accordion"
      style={{ gap: spacing }}
    >
      {games.map((game, index) => {
        const distance =
          active === null ? Number.POSITIVE_INFINITY : Math.abs(active - index);
        const isActive = distance === 0;
        const influence = Math.max(0, 1 - distance / REACH_FALLOFF_STEPS);

        const weight =
          active === null
            ? COLLAPSED_WEIGHT
            : isActive
              ? activeWeight
              : Math.min(
                  COLLAPSED_WEIGHT + safeReach * REACH_WEIGHT_SCALE * influence,
                  activeWeight,
                );

        const state = active === null ? "idle" : isActive ? "active" : "dim";

        return (
          <motion.button
            key={game.title}
            type="button"
            aria-label={`${game.title} (${game.studio})`}
            aria-pressed={isActive}
            data-state={state}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setActive(index);
            }}
            onFocus={() => setActive(index)}
            onClick={() => setActive((prev) => (prev === index ? null : index))}
            className="games-acc-panel"
            initial={false}
            animate={{ flexGrow: weight }}
            transition={transition}
            style={{ borderRadius: Math.round(spacing * 1.25) }}
          >
            <Image
              src={game.image}
              alt={game.alt}
              fill
              sizes="(max-width: 600px) 55vw, 260px"
              draggable={false}
              className="games-acc-img"
            />
            <span className="games-acc-caption" aria-hidden="true">
              <span className="games-acc-title">{game.title}</span>
              <span className="games-acc-studio">{game.studio}</span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
