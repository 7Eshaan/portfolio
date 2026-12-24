"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MergedPullRequest } from "@/lib/github";

const MAX_VISIBLE_PRS = 5;
const DIFF_BLOCK_KEYS = ["b1", "b2", "b3", "b4", "b5"] as const;

function formatStatCount(count: number): string {
  if (count >= 1000) {
    const k = count / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}K`;
  }
  return String(count);
}

function formatMergedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const month = date.toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });
  const year = String(date.getUTCFullYear()).slice(-2);
  return `${month} ${year}`;
}

function getDiffBlocks(additions: number, deletions: number): number {
  const total = additions + deletions;
  if (total === 0) return 0;
  if (additions > 0 && deletions === 0) return 5;
  if (additions === 0 && deletions > 0) return 0;
  return Math.min(4, Math.max(1, Math.round((additions / total) * 5)));
}

function formatShippedInto(repoNames: string[]): {
  highlighted: string;
  remainder: number;
} {
  if (repoNames.length === 0) return { highlighted: "", remainder: 0 };
  if (repoNames.length === 1) {
    return { highlighted: repoNames[0], remainder: 0 };
  }
  if (repoNames.length === 2) {
    return {
      highlighted: `${repoNames[0]} and ${repoNames[1]}`,
      remainder: 0,
    };
  }
  const head = repoNames.slice(0, 3).join(", ");
  return {
    highlighted: head,
    remainder: Math.max(0, repoNames.length - 3),
  };
}

export function OpenSourceList({
  prs,
  username,
}: {
  prs: MergedPullRequest[];
  username: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [hoveredUrl, setHoveredUrl] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef(new Map<string, HTMLAnchorElement>());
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
    (url: string, jump: boolean) => {
      const row = rowRefs.current.get(url);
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

  const activateRow = (url: string) => {
    movePillTo(url, hoveredUrl === null);
    setHoveredUrl(url);
  };

  useEffect(() => {
    if (!hoveredUrl) return;
    const handleResize = () => movePillTo(hoveredUrl, true);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hoveredUrl, movePillTo]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        setHoveredUrl(null);
      }
    };

    const handleFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !el.contains(next)) {
        setHoveredUrl(null);
      }
    };

    el.addEventListener("pointerleave", handlePointerLeave);
    el.addEventListener("focusout", handleFocusOut);
    return () => {
      el.removeEventListener("pointerleave", handlePointerLeave);
      el.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  const uniqueRepos = Array.from(
    new Map(
      prs.map((pr) => [
        pr.repo,
        { repo: pr.repo, repoName: pr.repoName, avatar: pr.ownerAvatar },
      ]),
    ).values(),
  );

  const shipped = formatShippedInto(uniqueRepos.map((item) => item.repoName));
  const hasOverflow = prs.length > MAX_VISIBLE_PRS;
  const visiblePrs = expanded ? prs : prs.slice(0, MAX_VISIBLE_PRS);
  const githubSearchUrl = `https://github.com/search?q=${encodeURIComponent(
    `is:pr is:merged author:${username} -user:${username}`,
  )}&type=pullrequests`;

  return (
    <div className="oss-board">
      {uniqueRepos.length > 0 && (
        <div className="oss-shipped">
          <div className="oss-avatars" aria-hidden="true">
            {uniqueRepos.slice(0, 10).map((item) => (
              <Image
                key={item.repo}
                src={item.avatar}
                alt=""
                width={26}
                height={26}
                className="oss-avatar"
              />
            ))}
          </div>
          <p className="oss-shipped-text">
            <span>Shipped into </span>
            <span className="oss-shipped-names">{shipped.highlighted}</span>
            {shipped.remainder > 0 && (
              <span> and {shipped.remainder} more</span>
            )}
          </p>
        </div>
      )}

      <div ref={cardRef} className="oss-card">
        <motion.span
          className="oss-row-pill"
          aria-hidden="true"
          initial={false}
          animate={{ opacity: hoveredUrl !== null ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0.08 : 0.14 }}
          style={{ y: springPillY, height: springPillHeight }}
        />
        {visiblePrs.map((pr) => {
          const greenBlocks = getDiffBlocks(pr.additions, pr.deletions);
          const totalChanged = pr.additions + pr.deletions;
          const isActive = hoveredUrl === pr.url;
          return (
            <a
              key={pr.url}
              ref={(node) => {
                if (node) rowRefs.current.set(pr.url, node);
                else rowRefs.current.delete(pr.url);
              }}
              href={pr.url}
              target="_blank"
              rel="noreferrer"
              title={pr.title}
              data-active={isActive ? "true" : "false"}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") {
                  activateRow(pr.url);
                }
              }}
              onFocus={() => activateRow(pr.url)}
              className="oss-row"
            >
              <Image
                src={pr.ownerAvatar}
                alt={`${pr.owner} avatar`}
                width={28}
                height={28}
                className="oss-row-avatar"
              />
              <div className="oss-row-main">
                <p className="oss-row-title">{pr.title}</p>
                <div className="oss-row-meta">
                  <span className="oss-row-repo">{pr.repo}</span>
                  <span className="oss-row-add">
                    +{formatStatCount(pr.additions)}
                  </span>
                  <span className="oss-row-del">
                    -{formatStatCount(pr.deletions)}
                  </span>
                  <span
                    className="oss-diff-blocks"
                    aria-hidden="true"
                    title={`+${pr.additions} -${pr.deletions}`}
                  >
                    {DIFF_BLOCK_KEYS.map((key, idx) => {
                      const tone =
                        totalChanged === 0
                          ? "empty"
                          : idx < greenBlocks
                            ? "add"
                            : "del";
                      return (
                        <span
                          key={key}
                          className={`oss-diff-block oss-diff-block--${tone}`}
                        />
                      );
                    })}
                  </span>
                </div>
              </div>
              <time dateTime={pr.mergedAt} className="oss-row-date">
                {formatMergedDate(pr.mergedAt)}
              </time>
            </a>
          );
        })}
      </div>

      <div className="oss-footer">
        {hasOverflow ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="oss-show-all"
          >
            {expanded ? "Show less" : "Show all"}
          </button>
        ) : (
          <a
            href={githubSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="oss-show-all"
          >
            View on GitHub
          </a>
        )}
      </div>
    </div>
  );
}
