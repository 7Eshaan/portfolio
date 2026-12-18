"use client";

import { useEffect, useRef } from "react";

const TEXT = "Cheers.";
// The period falls below the page crop. Fit the visible letters to the edges.
const VISIBLE_TEXT = TEXT.slice(0, -1);
const RAMP = [".", ":", "-", "=", "+", "*", "#", "%", "@"] as const;
const RING_DURATION = 2.2;
const TRAIL_DURATION = 1.2;
const COLD = 0.04;

type Ring = { x: number; y: number; age: number };

function noise(cell: number, frame: number) {
  let value = (cell * 374761393 + frame * 668265263) | 0;
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
}

/** A sampled type mask with a pointer-driven, decaying field of glyphs. */
export function AsciiCheers() {
  const surfaceRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const surface = surfaceRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!surface || !canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let cellWidth = 0;
    let cellHeight = 0;
    let cols = 0;
    let rows = 0;
    let offsetX = 0;
    let offsetY = 0;
    let font = "";
    let ink = "";
    let mask = new Float32Array(0);
    let heat = new Float32Array(0);
    let rings: Ring[] = [];
    let pointer: { x: number; y: number } | null = null;
    let last: { x: number; y: number } | null = null;
    let proximity = 0;
    let raf = 0;
    let previous = 0;
    let clock = 0;

    const radius = () => Math.max(26, Math.min(84, width * 0.055));

    function paint() {
      if (!ctx || !canvas || !cols) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ink;
      ctx.font = font;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const dot = Math.min(cellWidth, cellHeight) * 0.43;
      const rad = radius();
      const ringBands = rings.map(({ x, y, age }) => {
        const p = age / RING_DURATION;
        return {
          x,
          y,
          radius: 8 + (1 - (1 - p) ** 3) * Math.max(width, height) * 0.55,
          strength: 0.7 * (1 - p) ** 2 * Math.min(1, p * 6),
        };
      });

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const index = row * cols + col;
          const density = mask[index];
          if (density < 0.025) continue;
          let x = offsetX + (col + 0.5 + (row % 2) * 0.5) * cellWidth;
          let y = offsetY + (row + 0.5) * cellHeight;
          let warmth = heat[index];

          if (pointer && proximity > 0) {
            const distance = Math.hypot(x - pointer.x, y - pointer.y);
            const q = distance / rad;
            if (q < 1)
              warmth = Math.max(warmth, 0.98 * proximity * (1 - q * q) ** 2);
          }
          for (const ring of ringBands) {
            const d = (Math.hypot(x - ring.x, y - ring.y) - ring.radius) / 24;
            if (Math.abs(d) < 2.5) warmth += ring.strength * Math.exp(-d * d);
          }
          warmth = Math.min(1, warmth * (0.55 + 0.45 * density));

          if (pointer && proximity > 0) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const d = Math.hypot(dx, dy);
            if (d > 0 && d < rad * 2) {
              const falloff = 1 - (d / (rad * 2)) ** 2;
              const pull = Math.min(d * 0.6, 6 * proximity * falloff ** 2);
              x += (dx / d) * pull;
              y += (dy / d) * pull;
            }
          }

          if (warmth <= COLD) {
            ctx.globalAlpha = Math.min(1, 0.35 + 0.65 * density);
            ctx.beginPath();
            ctx.arc(
              x,
              y,
              Math.max(0.4, dot * Math.sqrt(density)),
              0,
              Math.PI * 2,
            );
            ctx.fill();
          } else {
            const shimmer =
              (noise(index, Math.floor(clock / 0.07)) - 0.5) *
              1.6 *
              Math.min(1, warmth * 2);
            const glyph = Math.max(
              0,
              Math.min(
                RAMP.length - 1,
                Math.floor(warmth * (RAMP.length - 1) + 0.5 + shimmer),
              ),
            );
            ctx.globalAlpha = Math.min(1, 0.45 + 0.55 * density);
            ctx.fillText(RAMP[glyph], x, y);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function build() {
      if (!surface || !canvas || !ctx) return;
      const rect = surface.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ink = getComputedStyle(surface).color;

      // Fit the same heavy sans face used by the site into the footer.
      const family = getComputedStyle(surface).fontFamily;
      const sample = document.createElement("canvas");
      const maskCtx = sample.getContext("2d", { willReadFrequently: true });
      if (!maskCtx) return;
      sample.width = Math.ceil(width);
      sample.height = Math.ceil(height);
      maskCtx.font = `800 100px ${family}`;
      maskCtx.textAlign = "center";
      maskCtx.textBaseline = "alphabetic";
      const probe = maskCtx.measureText(VISIBLE_TEXT);
      const inkWidth =
        probe.actualBoundingBoxLeft + probe.actualBoundingBoxRight;
      const size = ((width * 0.995) / Math.max(1, inkWidth)) * 100;
      maskCtx.font = `800 ${size}px ${family}`;
      const metrics = maskCtx.measureText(VISIBLE_TEXT);
      // Let the lower portion of the letterforms fall below the page edge.
      const textHeight =
        metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
      const baseline =
        height - metrics.actualBoundingBoxDescent + textHeight * 0.24;
      maskCtx.fillStyle = "#fff";
      const center =
        (width +
          metrics.actualBoundingBoxLeft -
          metrics.actualBoundingBoxRight) /
        2;
      maskCtx.fillText(VISIBLE_TEXT, center, baseline);
      const pixels = maskCtx.getImageData(
        0,
        0,
        sample.width,
        sample.height,
      ).data;

      const sizePx = Math.max(4, Math.min(9, width / 105));
      cellWidth = sizePx * 0.72;
      cellHeight = sizePx * 0.88;
      font = `500 ${sizePx}px ${getComputedStyle(surface).getPropertyValue("--font-mono") || "monospace"}`;
      cols = Math.max(1, Math.floor(width / cellWidth - 0.5));
      rows = Math.max(1, Math.floor(height / cellHeight));
      offsetX = (width - cols * cellWidth) / 2;
      offsetY = (height - rows * cellHeight) / 2;
      mask = new Float32Array(cols * rows);
      heat = new Float32Array(cols * rows);
      const alpha = (x: number, y: number) => {
        const px = Math.max(0, Math.min(sample.width - 1, Math.round(x)));
        const py = Math.max(0, Math.min(sample.height - 1, Math.round(y)));
        return pixels[(py * sample.width + px) * 4 + 3] / 255;
      };
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = offsetX + (col + 0.5 + (row % 2) * 0.5) * cellWidth;
          const y = offsetY + (row + 0.5) * cellHeight;
          const r = Math.min(cellWidth, cellHeight) * 0.4;
          mask[row * cols + col] =
            ((4 * alpha(x, y) +
              alpha(x - r, y) +
              alpha(x + r, y) +
              alpha(x, y - r) +
              alpha(x, y + r)) /
              8) **
            1.15;
        }
      }
      paint();
      surface.dataset.ready = "true";
    }

    function tick(now: number) {
      const dt = previous ? Math.min(0.05, (now - previous) / 1000) : 0;
      previous = now;
      clock += dt;
      const keep = Math.exp((-dt * 3) / TRAIL_DURATION);
      let warm = false;
      for (let i = 0; i < heat.length; i++) {
        const next = heat[i] * keep;
        heat[i] = next < 0.003 ? 0 : next;
        if (heat[i] > 0) warm = true;
      }
      rings = rings.filter((ring) => {
        ring.age += dt;
        return ring.age < RING_DURATION;
      });
      const target = pointer ? 1 : 0;
      proximity += (target - proximity) * (1 - 0.004 ** dt);
      paint();
      const moving =
        warm || rings.length > 0 || Math.abs(target - proximity) > 0.004;
      raf = moving && !motion.matches ? requestAnimationFrame(tick) : 0;
      if (!raf) previous = 0;
    }

    function wake() {
      if (motion.matches) return;
      if (!raf) {
        previous = 0;
        raf = requestAnimationFrame(tick);
      }
    }

    function point(event: PointerEvent) {
      if (motion.matches || !surface || !cols) return;
      const rect = surface.getBoundingClientRect();
      const next = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
      const start = last ?? next;
      const rad = radius();
      const steps = Math.max(
        1,
        Math.ceil(Math.hypot(next.x - start.x, next.y - start.y) / (rad / 3)),
      );
      for (let step = 1; step <= steps; step++) {
        const x = start.x + ((next.x - start.x) * step) / steps;
        const y = start.y + ((next.y - start.y) * step) / steps;
        const c0 = Math.max(0, Math.floor((x - offsetX - rad) / cellWidth) - 1);
        const c1 = Math.min(
          cols - 1,
          Math.ceil((x - offsetX + rad) / cellWidth),
        );
        const r0 = Math.max(0, Math.floor((y - offsetY - rad) / cellHeight));
        const r1 = Math.min(
          rows - 1,
          Math.ceil((y - offsetY + rad) / cellHeight),
        );
        for (let row = r0; row <= r1; row++) {
          for (let col = c0; col <= c1; col++) {
            const cx = offsetX + (col + 0.5 + (row % 2) * 0.5) * cellWidth;
            const cy = offsetY + (row + 0.5) * cellHeight;
            const q = ((cx - x) ** 2 + (cy - y) ** 2) / (rad * rad);
            if (q >= 1) continue;
            const index = row * cols + col;
            heat[index] = Math.min(1, heat[index] + 0.5 * (1 - q) ** 2);
          }
        }
      }
      pointer = next;
      last = next;
      wake();
    }

    function leave() {
      pointer = null;
      last = null;
      wake();
    }

    function press(event: PointerEvent) {
      if (motion.matches || !surface) return;
      const rect = surface.getBoundingClientRect();
      rings.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        age: 0,
      });
      if (rings.length > 6) rings.shift();
      wake();
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || event.buttons > 0) point(event);
    };
    const onEnter = (event: PointerEvent) => {
      last = null;
      if (event.pointerType !== "touch") point(event);
    };
    const onPress = (event: PointerEvent) => {
      if (event.pointerType === "touch") point(event);
      press(event);
    };
    burstRef.current = () => {
      if (motion.matches) return;
      rings.push({ x: width / 2, y: height / 2, age: 0 });
      if (rings.length > 6) rings.shift();
      wake();
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      previous = 0;
      pointer = null;
      last = null;
      proximity = 0;
      rings = [];
      heat.fill(0);
      paint();
    };
    const observer = new ResizeObserver(build);
    observer.observe(surface);
    const themeObserver = new MutationObserver(() => {
      ink = getComputedStyle(surface).color;
      paint();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    surface.addEventListener("pointerenter", onEnter);
    surface.addEventListener("pointermove", onMove);
    surface.addEventListener("pointerdown", onPress);
    surface.addEventListener("pointerleave", leave);
    surface.addEventListener("pointercancel", leave);
    const onRelease = (event: PointerEvent) => {
      if (event.pointerType === "touch") leave();
    };
    surface.addEventListener("pointerup", onRelease);
    motion.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    build();
    void document.fonts.ready.then(() => {
      if (surface.isConnected) build();
    });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      themeObserver.disconnect();
      surface.removeEventListener("pointerenter", onEnter);
      surface.removeEventListener("pointermove", onMove);
      surface.removeEventListener("pointerdown", onPress);
      surface.removeEventListener("pointerleave", leave);
      surface.removeEventListener("pointercancel", leave);
      surface.removeEventListener("pointerup", onRelease);
      motion.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
      burstRef.current = null;
      delete surface.dataset.ready;
    };
  }, []);

  return (
    <button
      ref={surfaceRef}
      type="button"
      className="ascii-cheers"
      aria-label="Cheers. Animate the lettering"
      onClick={(event) => {
        if (event.detail === 0) burstRef.current?.();
      }}
    >
      <span className="ascii-cheers-fallback" aria-hidden="true">
        {TEXT}
      </span>
      <canvas ref={canvasRef} className="ascii-cheers-canvas" />
    </button>
  );
}
