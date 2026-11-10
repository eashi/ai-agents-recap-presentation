import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const RAGFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signal = (start: number, end: number, from: number, to: number) => ({
    left: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 345, width: 350, height: 235, padding: 22, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>SHAREPOINT · ARTICLES</div>
        <div style={{ position: "absolute", left: 20, top: 61, width: 306, height: 84, padding: "13px 15px", boxSizing: "border-box", border: "2px solid #86aaa5", borderRadius: 11, background: "#edf4f1" }}>
          <div style={{ color: "#006b62", fontSize: 19, fontWeight: 700 }}>Remote work policy</div>
          <div style={{ marginTop: 6, color: "#425a69", fontSize: 15 }}>Work arrangements and eligibility</div>
          <div style={{ position: "absolute", top: 11, right: 10, padding: "5px 7px", borderRadius: 6, background: "#006b62", color: "#ffffff", fontSize: 11, fontWeight: 700, letterSpacing: 0.5, opacity: appear(3.1) }}>MATCHED</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 158, width: 306, height: 48, padding: "13px 15px", boxSizing: "border-box", border: "1px solid #d5dfda", borderRadius: 10, color: "#425a69", fontSize: 17, fontWeight: 700 }}>
          Travel &amp; expenses
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 615, width: 350, height: 145, padding: "20px 22px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>USER QUESTION</div>
        <div style={{ marginTop: 12, fontSize: 25, lineHeight: 1.2, fontWeight: 700 }}>“How many days can I work remotely?”</div>
      </div>

      <div style={{ position: "absolute", left: 520, top: 295, width: 620, height: 435, padding: 24, boxSizing: "border-box", borderRadius: 22, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 24, top: 70, width: 572, height: 72, padding: "13px 16px", boxSizing: "border-box", borderRadius: 11, background: "#ffffff", color: "#172a3a", opacity: appear(1.35) }}>
          <div style={{ color: "#425a69", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>CURRENT QUESTION</div>
          <div style={{ marginTop: 5, fontSize: 21, fontWeight: 700 }}>How many days can I work remotely?</div>
        </div>
        <div style={{ position: "absolute", left: 24, top: 157, width: 572, height: 48, padding: "13px 16px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 10, background: "#1c2b33", color: "#9de2d1", fontSize: 16, fontWeight: 700, letterSpacing: 1, opacity: appear(2.35) }}>
          RETRIEVE A RELEVANT ARTICLE
        </div>
        <div style={{ position: "absolute", left: 24, top: 220, width: 572, height: 127, padding: "14px 16px", boxSizing: "border-box", border: "2px solid #648c85", borderRadius: 11, background: "#1c2b33", opacity: appear(4.05) }}>
          <div style={{ color: "#9de2d1", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>RETRIEVED EXCERPT · ADDED TO CONTEXT</div>
          <div style={{ marginTop: 10, color: "#ffffff", fontSize: 21, lineHeight: 1.3, fontWeight: 700 }}>“Up to 2 days per week, with manager approval.”</div>
        </div>
        <div style={{ position: "absolute", left: 24, top: 365, width: 572, paddingTop: 10, borderTop: "1px solid #52656b", color: "#9de2d1", fontSize: 16, fontWeight: 700, letterSpacing: 1, textAlign: "center", opacity: appear(5.15) }}>
          QUESTION + EXCERPT → MODEL
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 385, width: 310, height: 265, padding: 25, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 25, color: "#425a69", fontSize: 15, fontWeight: 700, letterSpacing: 1, opacity: appear(6.2) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 9, color: "#006b62", fontSize: 24, lineHeight: 1.22, fontWeight: 700, opacity: appear(6.2) }}>“Up to 2 days a week, with manager approval.”</div>
        <div style={{ marginTop: 12, color: "#425a69", fontSize: 14, opacity: appear(6.2) }}>Source: Remote work policy</div>
      </div>

      <svg aria-hidden="true" style={{ position: "absolute", top: 668, left: 450 }} width="70" height="20" viewBox="0 0 70 20">
        <path d="M 2 10 H 68 M 58 4 L 68 10 L 58 16" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden="true" style={{ position: "absolute", top: 445, left: 450 }} width="70" height="42" viewBox="0 0 70 42">
        <path d="M 68 10 H 2 M 12 4 L 2 10 L 12 16 M 2 32 H 68 M 58 26 L 68 32 L 58 38" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden="true" style={{ position: "absolute", top: 508, left: 1140 }} width="50" height="20" viewBox="0 0 50 20">
        <path d="M 2 10 H 48 M 38 4 L 48 10 L 38 16" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", top: 671, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(0.85, 1.55, 450, 510) }} />
      <div style={{ position: "absolute", top: 448, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(2.45, 3.05, 510, 450) }} />
      <div style={{ position: "absolute", top: 470, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(3.35, 4.1, 450, 510) }} />
      <div style={{ position: "absolute", top: 511, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(5.45, 6.05, 1140, 1180) }} />

      <div style={{ position: "absolute", left: 100, top: 790, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 18, fontSize: 27, fontWeight: 700, opacity: appear(7.05) }}>
        Retrieved context is added on each request here; RAG patterns vary.
      </div>
    </>
  );
};

export const RAGSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 06
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>RAG</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>Retrieve relevant content, add it to context, then ask the model.</div>
    <RAGFlow />
  </AbsoluteFill>
);
