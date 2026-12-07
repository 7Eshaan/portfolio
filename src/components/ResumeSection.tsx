"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/lib/portfolio";
import { RevealSection } from "./RevealSection";

export function ResumeSection() {
  const { resume } = portfolioData;
  const frameRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [activeSteps, setActiveSteps] = useState<boolean[]>(() =>
    resume.timeline.map(() => false),
  );

  useEffect(() => {
    const frame = frameRef.current;
    const fill = fillRef.current;
    if (!frame || !fill) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    function updateTimeline() {
      if (!frame || !fill) return;
      const count = portfolioData.resume.timeline.length;
      if (reducedMotion) {
        fill.style.transform = "scaleY(1)";
        setActiveSteps((prev) =>
          prev.every(Boolean) ? prev : prev.map(() => true),
        );
        return;
      }

      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.82;
      const end = vh * 0.25;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / (rect.height + (start - end) * 0.35)),
      );

      fill.style.transform = `scaleY(${progress.toFixed(3)})`;

      setActiveSteps((prev) => {
        let changed = false;
        const next = prev.map((active, idx) => {
          if (active) return true;
          const threshold = idx / Math.max(1, count);
          if (progress >= threshold + 0.05) {
            changed = true;
            return true;
          }
          return false;
        });
        return changed ? next : prev;
      });
    }

    window.addEventListener("scroll", updateTimeline, { passive: true });
    updateTimeline();
    return () => window.removeEventListener("scroll", updateTimeline);
  }, []);

  return (
    <RevealSection id="resume" className="resume-section">
      <div className="section-grid">
        <div className="section-gutter">
          <h2 className="section-label">{resume.label}</h2>
        </div>
        <div className="section-body">
          <h3 className="section-heading">{resume.heading}</h3>

          <div ref={frameRef} className="timeline-frame" id="timeline-frame">
            <div className="timeline-line-track" aria-hidden="true">
              <div
                ref={fillRef}
                className="timeline-line-fill"
                id="timeline-line-fill"
              />
            </div>

            {resume.timeline.map((row, idx) => (
              <div
                key={`${row.date}-${row.title}`}
                className={`timeline-row${activeSteps[idx] ? " is-active" : ""}`}
                data-step={idx}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-date">{row.date}</div>
                <div className="timeline-content">
                  <h4 className="timeline-title">{row.title}</h4>
                  <p className="timeline-desc">{row.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="resume-panels">
            {resume.panels.map((panel) => (
              <div key={panel.title} className="resume-panel">
                <h4 className="resume-panel-title">{panel.title}</h4>
                <ul className="resume-panel-list">
                  {panel.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="resume-actions">
            <a href="/resume.pdf" className="pill-btn pill-btn--primary">
              Download resume
            </a>
            <a href="#contact" className="pill-btn pill-btn--ghost">
              Reach out
            </a>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
