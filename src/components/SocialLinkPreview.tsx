"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import Image from "next/image";
import { type PointerEvent, useState } from "react";
import type { SocialLink } from "@/lib/portfolio";

const MAX_OFFSET_X = 18;
const MAX_TILT_DEG = 2.5;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function SocialLinkPreview({ social }: { social: SocialLink }) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  const rawX = useMotionValue(0);
  const rawRotate = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 22 });
  const springRotate = useSpring(rawRotate, { stiffness: 260, damping: 22 });

  const resetMotion = () => {
    rawX.set(0);
    rawRotate.set(0);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch") return;
    setOpen(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch" || reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const delta = event.clientX - (rect.left + rect.width / 2);
    rawX.set(clamp(delta * 0.35, -MAX_OFFSET_X, MAX_OFFSET_X));
    rawRotate.set(
      clamp(
        (delta / (rect.width / 2)) * MAX_TILT_DEG,
        -MAX_TILT_DEG,
        MAX_TILT_DEG,
      ),
    );
  };

  const handlePointerLeave = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch") return;
    setOpen(false);
    resetMotion();
  };

  return (
    <span className="social-preview-anchor">
      <a
        href={social.href}
        target="_blank"
        rel="noreferrer"
        className="social-link"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          setOpen(false);
          resetMotion();
        }}
      >
        {social.label}
      </a>

      {social.preview && (
        <span className="social-preview-positioner" aria-hidden="true">
          <AnimatePresence>
            {open && (
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, scale: 0.88 }
                }
                animate={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 8, scale: 0.92 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0.12 }
                    : { type: "spring", stiffness: 320, damping: 24, mass: 0.7 }
                }
                style={
                  reducedMotion
                    ? undefined
                    : { x: springX, rotate: springRotate }
                }
                className="social-preview-card"
              >
                <Image
                  src={social.preview.src}
                  alt={social.preview.alt}
                  width={social.preview.width}
                  height={social.preview.height}
                  sizes="232px"
                  className="social-preview-img"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </span>
      )}
    </span>
  );
}
