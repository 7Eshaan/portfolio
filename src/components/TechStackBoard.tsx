"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { TechStackItem, TechStackLayer } from "@/lib/portfolio";
import { StackGlyph } from "./StackGlyph";

interface WireTrace {
  id: string;
  d: string;
}

interface TechStackBoardProps {
  layers: readonly TechStackLayer[];
  items: readonly TechStackItem[];
}

export function TechStackBoard({ layers, items }: TechStackBoardProps) {
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [pinnedName, setPinnedName] = useState<string | null>(null);
  const [wires, setWires] = useState<WireTrace[]>([]);

  const bodyRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef(new Map<string, HTMLButtonElement>());
  const reducedMotion = useReducedMotion() ?? false;

  const activeName = hoveredName ?? pinnedName;
  const activeItem = items.find((item) => item.name === activeName) ?? null;

  const linkedSet = new Set(activeItem?.connects ?? []);
  const activeLayers = new Set<string>();
  if (activeItem) {
    activeLayers.add(activeItem.category);
    for (const item of items) {
      if (linkedSet.has(item.name)) activeLayers.add(item.category);
    }
  }

  const measureWires = useCallback((source: TechStackItem | null) => {
    const bodyEl = bodyRef.current;
    if (!bodyEl || !source) {
      setWires([]);
      return;
    }

    const sourceEl = nodeRefs.current.get(source.name);
    if (!sourceEl) {
      setWires([]);
      return;
    }

    const bodyRect = bodyEl.getBoundingClientRect();
    const sRect = sourceEl.getBoundingClientRect();
    const x1 = sRect.left - bodyRect.left + sRect.width / 2;
    const y1 = sRect.top - bodyRect.top + sRect.height / 2;

    const nextWires: WireTrace[] = [];
    for (const targetName of source.connects) {
      const targetEl = nodeRefs.current.get(targetName);
      if (!targetEl) continue;
      const tRect = targetEl.getBoundingClientRect();
      const x2 = tRect.left - bodyRect.left + tRect.width / 2;
      const y2 = tRect.top - bodyRect.top + tRect.height / 2;

      let d: string;
      if (Math.abs(y1 - y2) >= 14) {
        const midY = (y1 + y2) / 2;
        d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
      } else {
        d = `M ${x1} ${y1} C ${x1} ${y1 - 24}, ${x2} ${y2 - 24}, ${x2} ${y2}`;
      }

      nextWires.push({ id: `${source.name}->${targetName}`, d });
    }

    setWires(nextWires);
  }, []);

  useEffect(() => {
    measureWires(activeItem);
    if (!activeItem) return;

    const handleResize = () => measureWires(activeItem);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeItem, measureWires]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        setHoveredName(null);
      }
    };

    const handleFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !el.contains(next)) {
        setHoveredName(null);
        setPinnedName(null);
      }
    };

    el.addEventListener("pointerleave", handlePointerLeave);
    el.addEventListener("focusout", handleFocusOut);
    return () => {
      el.removeEventListener("pointerleave", handlePointerLeave);
      el.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  return (
    <div className="stack-board">
      <div className="stack-shell">
        <div
          ref={bodyRef}
          className="blueprint-body"
          data-has-active={activeItem ? "true" : "false"}
        >
          <svg className="blueprint-wires" aria-hidden="true">
            <AnimatePresence>
              {activeItem &&
                wires.map((wire) => (
                  <motion.path
                    key={wire.id}
                    d={wire.d}
                    fill="none"
                    stroke={activeItem.color}
                    strokeWidth={1.35}
                    strokeLinecap="round"
                    initial={
                      reducedMotion
                        ? { opacity: 0.52 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    animate={{ pathLength: 1, opacity: 0.52 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { pathLength: 1, opacity: 0 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            pathLength: {
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.14 },
                          }
                    }
                  />
                ))}
            </AnimatePresence>
          </svg>

          {layers.map((layer) => {
            const tierItems = items.filter(
              (item) => item.category === layer.id,
            );
            const tierActive = activeLayers.has(layer.id);

            return (
              <div
                key={layer.id}
                className="blueprint-tier"
                data-tier-active={tierActive ? "true" : "false"}
              >
                <div className="blueprint-tier-head">
                  <span className="blueprint-tier-code">{layer.code}</span>
                  <span
                    className="blueprint-tier-dot"
                    style={
                      tierActive && activeItem
                        ? { backgroundColor: activeItem.color }
                        : undefined
                    }
                    aria-hidden="true"
                  />
                  <span className="blueprint-tier-label">{layer.label}</span>
                </div>

                <div className="blueprint-nodes">
                  {tierItems.map((item) => {
                    const isActive = activeItem?.name === item.name;
                    const isLinked = !isActive && linkedSet.has(item.name);
                    const state = !activeItem
                      ? "idle"
                      : isActive
                        ? "active"
                        : isLinked
                          ? "linked"
                          : "dim";

                    return (
                      <button
                        key={item.name}
                        ref={(node) => {
                          if (node) nodeRefs.current.set(item.name, node);
                          else nodeRefs.current.delete(item.name);
                        }}
                        type="button"
                        data-state={state}
                        style={{ "--brand": item.color } as CSSProperties}
                        onPointerEnter={(event) => {
                          if (event.pointerType !== "touch") {
                            setHoveredName(item.name);
                          }
                        }}
                        onFocus={() => setHoveredName(item.name)}
                        onClick={() =>
                          setPinnedName((prev) =>
                            prev === item.name ? null : item.name,
                          )
                        }
                        className="blueprint-node"
                      >
                        <span
                          className="blueprint-node-icon"
                          aria-hidden="true"
                        >
                          <StackGlyph name={item.name} />
                        </span>
                        <span className="blueprint-node-name">{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="stack-statusbar" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {activeItem ? (
              <motion.div
                key={activeItem.name}
                initial={reducedMotion ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: reducedMotion ? 0 : 0.12 }}
                className="stack-statusbar-inner"
              >
                <span className="stack-status-left">
                  <span
                    className="stack-status-dot"
                    style={{ backgroundColor: activeItem.color }}
                    aria-hidden="true"
                  />
                  <span className="stack-status-name">{activeItem.name}</span>
                  <span className="stack-status-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="stack-status-role">{activeItem.role}</span>
                </span>
                <span className="stack-status-right">
                  {activeItem.projects?.length
                    ? activeItem.projects.join(", ")
                    : `${activeItem.connects.length} linked`}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={reducedMotion ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: reducedMotion ? 0 : 0.12 }}
                className="stack-statusbar-inner"
              >
                <span className="stack-status-left">
                  <span className="stack-status-dot" aria-hidden="true" />
                  <span className="stack-status-idle">
                    hover any node to trace architecture
                  </span>
                </span>
                <span className="stack-status-right">
                  {items.length} tools · {layers.length} tiers
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
