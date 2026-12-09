"use client";

import {
  type MotionValue,
  motion,
  motionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import React, { type PropsWithChildren, useContext, useRef } from "react";
import { cn } from "@/lib/utils";

const DockContext = React.createContext<MotionValue<number> | null>(null);

export interface DockProps extends PropsWithChildren {
  className?: string;
  direction?: "top" | "middle" | "bottom";
}

export function Dock({ className, children, direction = "middle" }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <DockContext.Provider value={mouseX}>
      <motion.div
        onMouseMove={(event) => mouseX.set(event.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          "flex h-[48px] w-fit shrink-0 items-center gap-1.5 rounded-2xl border border-[var(--rule)] bg-[var(--fill-ghost)] px-3",
          direction === "middle" && "origin-center",
          direction === "top" && "origin-top",
          direction === "bottom" && "origin-bottom",
          className,
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
}

export interface DockIconProps extends PropsWithChildren {
  className?: string;
}

export function DockIcon({ children, className }: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useContext(DockContext);

  const distance = useTransform(mouseX ?? motionValue(Infinity), (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: 0,
    };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-100, 0, 100], [34, 46, 34]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 170,
    damping: 12,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className={cn(
        "flex aspect-square items-center justify-center rounded-full",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
