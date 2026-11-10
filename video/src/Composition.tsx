import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const ink = "#172a3a";
const muted = "#425a69";
const teal = "#006b62";

const Token: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      display: "inline-block",
      padding: "12px 18px",
      borderRadius: 10,
      border: "2px solid #86aaa5",
      background: "#e4f2ee",
      color: "#004e48",
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
      fontSize: 28,
      fontWeight: 700,
      whiteSpace: "pre",
    }}
  >
    {children}
  </span>
);

const MovingSignals: React.FC = () => {
  const frame = useCurrentFrame();
  const left = interpolate(frame, [12, 65], [490, 604], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const right = interpolate(frame, [78, 135], [964, 1078], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      {[486, 960].map((x) => (
        <svg key={x} aria-hidden="true" width="140" height="22" viewBox="0 0 140 22" style={{ position: "absolute", top: 428, left: x }}>
          <path d="M 2 11 H 136 M 126 5 L 136 11 L 126 17" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
      <div style={{ position: "absolute", top: 428, left, width: 22, height: 22, borderRadius: "50%", background: teal, opacity: interpolate(frame, [65, 74], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      <div style={{ position: "absolute", top: 428, left: right, width: 22, height: 22, borderRadius: "50%", background: teal, opacity: frame >= 78 ? interpolate(frame, [135, 144], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0 }} />
    </>
  );
};

export const ModelSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: ink, fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: teal, fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 01
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>
      Model
    </div>
    <div style={{ position: "absolute", left: 103, top: 225, color: muted, fontSize: 32 }}>
      Text in. Text out. In pieces called tokens.
    </div>

    <MovingSignals />

    <div style={{ position: "absolute", left: 100, top: 332, width: 380, height: 230, background: "#ffffff", border: "2px solid #c6d4d0", borderRadius: 20, padding: "26px 28px", boxSizing: "border-box" }}>
      <div style={{ color: muted, fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>INPUT</div>
      <div style={{ marginTop: 16, fontSize: 36, fontWeight: 700 }}>“Say hello”</div>
      <div style={{ display: "flex", gap: 8, marginTop: 22 }}><Token>Say</Token><Token>{" hello"}</Token></div>
    </div>

    <div style={{ position: "absolute", left: 632, top: 314, width: 326, height: 266, background: "#111a22", borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
      <div style={{ color: "#9de2d1", fontSize: 22, letterSpacing: 3, fontWeight: 700 }}>BLACK BOX</div>
      <div style={{ marginTop: 16, fontSize: 51, fontWeight: 700 }}>Model</div>
      <div style={{ marginTop: 14, fontSize: 25, color: "#e2edeb" }}>predicts what comes next</div>
    </div>

    <div style={{ position: "absolute", left: 1100, top: 332, width: 400, height: 230, background: "#ffffff", border: "2px solid #c6d4d0", borderRadius: 20, padding: "26px 28px", boxSizing: "border-box" }}>
      <div style={{ color: muted, fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>POSSIBLE OUTPUTS</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 18 }}><Token>Hello</Token><Token>!</Token></div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}><Token>Hi</Token><Token>!</Token></div>
    </div>

    <div style={{ position: "absolute", left: 100, top: 675, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 30, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ fontSize: 32, fontWeight: 700 }}>With sampling, the same input can produce different answers.</div>
    </div>
    <div style={{ position: "absolute", left: 100, top: 787, color: muted, fontSize: 22 }}>Token splits are illustrative and vary by model.</div>
  </AbsoluteFill>
);
