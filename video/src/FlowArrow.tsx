/** A directional connector between two diagram nodes. Coordinates are slide pixels. */
export const FlowArrow: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => {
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

  return (
    <svg aria-hidden="true" style={{ position: "absolute", left, top, pointerEvents: "none" }} width={Math.abs(dx) + 16} height={Math.abs(dy) + 16}>
      <path d={`M ${startX} ${startY} L ${endX} ${endY} M ${headX - uy * 6} ${headY + ux * 6} L ${endX} ${endY} L ${headX + uy * 6} ${headY - ux * 6}`} fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
