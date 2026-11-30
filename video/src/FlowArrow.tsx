import { useId } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/** A connector revealed in its direction of travel. Timings are in seconds. */
export const FlowArrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; timings: [number, number][]; end?: number }> = ({ x1, y1, x2, y2, timings, end }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const id = useId().replace(/:/g, "");
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const left = Math.min(x1, x2) - 8;
  const top = Math.min(y1, y2) - 8;
  const startX = x1 - left + ux * 2;
  const startY = y1 - top + uy * 2;
  const endX = x2 - left - ux * 2;
  const endY = y2 - top - uy * 2;
  const headX = endX - ux * 10;
  const headY = endY - uy * 10;
  const seconds = frame / fps;
  const current = timings.reduce((index, timing, i) => seconds >= timing[0] ? i : index, -1);
  const timing = timings[current];
  const progress = timing ? interpolate(seconds, timing, [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const next = timings[current + 1];
  const opacity = (current < 0 ? 0 : next ? interpolate(seconds, [next[0] - 0.2, next[0]], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1) *
    (end === undefined ? 1 : interpolate(seconds, [end, end + 0.35], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const fadeLength = Math.min(24, length / 2);
  const edge = -8 + progress * (length + 16 + fadeLength);
  const edgeX = startX + ux * edge;
  const edgeY = startY + uy * edge;

  return (
    <svg aria-hidden="true" style={{ position: "absolute", left, top, pointerEvents: "none", opacity }} width={Math.abs(dx) + 16} height={Math.abs(dy) + 16}>
      <defs>
        <linearGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" x1={edgeX - ux * fadeLength} y1={edgeY - uy * fadeLength} x2={edgeX} y2={edgeY}>
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width={Math.abs(dx) + 16} height={Math.abs(dy) + 16}>
          <rect width={Math.abs(dx) + 16} height={Math.abs(dy) + 16} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <path d={`M ${startX} ${startY} L ${endX} ${endY} M ${headX - uy * 6} ${headY + ux * 6} L ${endX} ${endY} L ${headX + uy * 6} ${headY - ux * 6}`} fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" mask={`url(#${id}-mask)`} />
    </svg>
  );
};
