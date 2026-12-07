"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData, type ToolItem } from "@/lib/portfolio";
import { RevealSection } from "./RevealSection";
import { ToolGraphic } from "./ToolIcons";

function ToolTrack({
  items,
  hidden = false,
}: {
  items: readonly ToolItem[];
  hidden?: boolean;
}) {
  return (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((tool) => (
        <div
          key={tool.id}
          className={`tool-tile${tool.wide ? " tool-tile--wide" : ""}`}
          title={hidden ? undefined : tool.title}
        >
          <ToolGraphic id={tool.id} />
        </div>
      ))}
    </div>
  );
}

export function ToolsSection() {
  const { tools } = portfolioData;
  const stageRef = useRef<HTMLElement>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setRunning(entry.isIntersecting);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <RevealSection id="tools" className="tools-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">{tools.label}</h2>
        </div>
        <div className="section-body">
          <section
            ref={stageRef}
            id="tools-stage"
            className={`tools-stage${running ? " is-running" : ""}`}
            aria-label="Tools and software marquee"
          >
            <div className="marquee-row marquee-row--left">
              <ToolTrack items={tools.upperRow} />
              <ToolTrack items={tools.upperRow} hidden />
            </div>
            <div className="marquee-row marquee-row--right">
              <ToolTrack items={tools.lowerRow} />
              <ToolTrack items={tools.lowerRow} hidden />
            </div>
          </section>
        </div>
      </div>
    </RevealSection>
  );
}
