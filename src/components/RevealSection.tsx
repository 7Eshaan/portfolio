"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

interface RevealSectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export function RevealSection({
  id,
  className = "",
  children,
}: RevealSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`section ${className}${visible ? " is-visible" : ""}`.trim()}
    >
      <div className="section-rule" aria-hidden="true" />
      {children}
    </section>
  );
}
