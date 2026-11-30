import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const RAGFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const assemble = appear(4.65);
  const delivery = interpolate(frame, [5.45 * fps, 6.15 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const packet = (
    <>
      <div style={{ color: "var(--accent)", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>SENT TO MODEL</div>
      <div style={{ marginTop: 13, padding: "12px 14px", borderRadius: 9, background: "var(--panel)", transform: `translateY(${-25 * (1 - assemble)}px)` }}>
        <div style={{ color: "var(--muted)", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>QUESTION</div>
        <div style={{ marginTop: 6, fontSize: 26, lineHeight: 1.2, fontWeight: 700 }}>How many days can I work remotely?</div>
      </div>
      <div style={{ color: "var(--accent)", fontSize: 32, fontWeight: 700, lineHeight: 1, textAlign: "center" }}>+</div>
      <div style={{ padding: "12px 14px", borderRadius: 9, background: "var(--panel)", transform: `translateY(${25 * (1 - assemble)}px)` }}>
        <div style={{ color: "var(--accent)", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>RETRIEVED EXCERPT</div>
        <div style={{ marginTop: 6, fontSize: 26, lineHeight: 1.2, fontWeight: 700 }}>“Up to 2 days per week, with manager approval.”</div>
      </div>
    </>
  );
  const packetStyle: React.CSSProperties = {
    position: "absolute", left: 544, top: 345, width: 572, padding: 18,
    boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 14,
    background: "var(--inset)", color: "var(--text)",
  };

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 510, width: 350, height: 375, padding: 22, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>SHAREPOINT · ARTICLES</div>
        <div style={{ position: "absolute", left: 20, top: 30, width: 306, height: 150, padding: "15px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 11, background: "var(--inset)" }}>
          <div style={{ color: "var(--accent)", fontSize: 23, fontWeight: 700 }}>Remote work policy</div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 19, lineHeight: 1.2 }}>Work arrangements and eligibility</div>
          <div style={{ position: "absolute", left: 15, top: 105, padding: "5px 7px", borderRadius: 6, background: "var(--accent)", color: "var(--accent-contrast)", fontSize: 14, fontWeight: 700, letterSpacing: 0.5, opacity: appear(3.1) }}>MATCHED</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 200, width: 306, height: 150, padding: "15px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 11, background: "var(--inset)" }}>
          <div style={{ color: "var(--accent)", fontSize: 23, fontWeight: 700 }}>Travel &amp; expenses</div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 19, lineHeight: 1.2 }}>Travel bookings and reimbursements</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 325, width: 350, height: 145, padding: "20px 22px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>USER QUESTION</div>
        <div style={{ marginTop: 12, fontSize: 29, lineHeight: 1.2, fontWeight: 700 }}>“How many days can I work remotely?”</div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 520, top: 295, width: 620, height: 590, padding: 24, boxSizing: "border-box", borderRadius: 22, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div className="box-title" style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 24, top: 50, width: 572, height: 100, padding: "16px", boxSizing: "border-box", borderRadius: 11, background: "var(--panel)", color: "var(--text)", opacity: appear(1.35) * (1 - assemble) }}>
          <div style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>CURRENT QUESTION</div>
          <div style={{ marginTop: 7, fontSize: 27, fontWeight: 700 }}>How many days can I work remotely?</div>
        </div>
        <div style={{ position: "absolute", left: 24, top: 170, width: 572, height: 65, padding: "19px 16px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 10, background: "var(--inset)", color: "var(--accent)", fontSize: 20, fontWeight: 700, letterSpacing: 1, opacity: appear(2.35) * (1 - assemble) }}>
          RETRIEVE A RELEVANT ARTICLE
        </div>
        <div style={{ position: "absolute", left: 24, top: 255, width: 572, height: 170, padding: "18px 16px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 11, background: "var(--inset)", opacity: appear(4.05) * (1 - assemble) }}>
          <div style={{ color: "var(--accent)", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>RETRIEVED EXCERPT · ADDED TO CONTEXT</div>
          <div style={{ marginTop: 10, color: "var(--text)", fontSize: 28, lineHeight: 1.3, fontWeight: 700 }}>“Up to 2 days per week, with manager approval.”</div>
        </div>
        <div style={{ position: "absolute", left: 24, top: 465, width: 572, paddingTop: 15, borderTop: "1px solid var(--border)", color: "var(--accent)", fontSize: 19, fontWeight: 700, letterSpacing: 1, textAlign: "center", opacity: assemble }}>
          HARNESS SENDS QUESTION + EXCERPT → MODEL
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 385, width: 310, height: 500, padding: 25, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 25, color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 1, opacity: appear(6.55) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 9, color: "var(--accent)", fontSize: 29, lineHeight: 1.25, fontWeight: 700, opacity: appear(6.55) }}>“Up to 2 days a week, with manager approval.”</div>
        <div style={{ marginTop: 18, color: "var(--muted)", fontSize: 19, lineHeight: 1.3, opacity: appear(6.55) }}>Source: Remote work policy</div>
      </div>

      <FlowArrow x1={450} y1={397} x2={520} y2={397} timings={[[0.85, 1.55]]} />
      <FlowArrow x1={520} y1={520} x2={450} y2={520} timings={[[2.45, 3.05]]} />
      <FlowArrow x1={450} y1={578} x2={520} y2={578} timings={[[3.35, 4.1]]} />
      <FlowArrow x1={1140} y1={518} x2={1190} y2={518} timings={[[5.45, 6.05]]} />

      <div style={{ ...packetStyle, opacity: assemble }}>{packet}</div>
      <div aria-hidden="true" style={{ ...packetStyle, opacity: appear(5.45) * (1 - appear(6.15)), transformOrigin: "top left", transform: `translate(${655 * delivery}px, ${40 * delivery}px) scale(${1 - 0.5 * delivery})` }}>{packet}</div>
    </>
  );
};

export const RAGSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">RAG</div>
    <RAGFlow />
  </AbsoluteFill>
);
