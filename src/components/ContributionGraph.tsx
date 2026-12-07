"use client";

import { useEffect, useRef, useState } from "react";
import type { ContributionCalendar, ContributionDay } from "@/lib/github";

interface HoveredDay {
  day: ContributionDay;
  weekIndex: number;
}

const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

export function ContributionGraph({
  calendar,
  username,
}: {
  calendar: ContributionCalendar;
  username: string;
}) {
  const [hovered, setHovered] = useState<HoveredDay | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const weekCount = calendar.weeks.length;

  useEffect(() => {
    const el = scrollRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, []);

  return (
    <div className="contrib-board">
      <div className="contrib-header">
        <p className="contrib-summary">
          <span className="contrib-summary-title">contributions</span>
          <span className="contrib-summary-slash"> / </span>
          <span className="contrib-summary-count">
            {calendar.total.toLocaleString("en-US")} in the last year
          </span>
        </p>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="contrib-handle"
        >
          @{username}
        </a>
      </div>

      <div className="contrib-graph-shell">
        {hovered && (
          <div
            role="status"
            className="contrib-tooltip"
            style={{
              left: `${Math.min(86, Math.max(14, ((hovered.weekIndex + 0.5) / weekCount) * 100))}%`,
            }}
          >
            {hovered.day.tooltip}
          </div>
        )}

        <div className="contrib-layout">
          <div className="contrib-days" aria-hidden="true">
            <span className="contrib-day-spacer" />
            <div className="contrib-day-rows">
              <span className="contrib-day-slot" />
              <span className="contrib-day-slot">
                <span>Mon</span>
              </span>
              <span className="contrib-day-slot" />
              <span className="contrib-day-slot">
                <span>Wed</span>
              </span>
              <span className="contrib-day-slot" />
              <span className="contrib-day-slot">
                <span>Fri</span>
              </span>
              <span className="contrib-day-slot" />
            </div>
          </div>

          <div ref={scrollRef} className="contrib-scroll">
            <div className="contrib-canvas">
              <div className="contrib-months" aria-hidden="true">
                {calendar.months.map((month) => {
                  const isEdgeRight = month.weekIndex >= weekCount - 2;
                  return (
                    <span
                      key={`${month.label}-${month.weekIndex}`}
                      className={
                        isEdgeRight
                          ? "contrib-month contrib-month--end"
                          : "contrib-month"
                      }
                      style={
                        isEdgeRight
                          ? { right: 0 }
                          : { left: `${(month.weekIndex / weekCount) * 100}%` }
                      }
                    >
                      {month.label}
                    </span>
                  );
                })}
              </div>

              <div
                className="contrib-weeks"
                style={{
                  gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`,
                }}
              >
                {calendar.weeks.map((week, weekIndex) => {
                  const weekKey =
                    week.find((d) => d !== null)?.date ?? `week-${weekIndex}`;
                  return (
                    <div key={weekKey} className="contrib-week">
                      {week.map((day, dayIndex) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            className="contrib-cell"
                            data-level={day.level}
                            aria-label={day.tooltip}
                            title={day.tooltip}
                            onMouseEnter={() => setHovered({ day, weekIndex })}
                            onMouseLeave={() => setHovered(null)}
                            onFocus={() => setHovered({ day, weekIndex })}
                            onBlur={() => setHovered(null)}
                          />
                        ) : (
                          <span
                            key={`${weekKey}-${WEEKDAYS[dayIndex]}`}
                            className="contrib-cell-empty"
                            aria-hidden="true"
                          />
                        ),
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
