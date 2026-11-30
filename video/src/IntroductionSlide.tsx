import { AbsoluteFill } from "remotion";

export const IntroductionSlide: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "var(--slide)",
      color: "var(--text)",
      fontFamily: '"Arial", "Helvetica Neue", sans-serif',
      padding: "120px 140px",
      boxSizing: "border-box",
    }}
  >
    <div style={{ color: "var(--accent)", fontSize: 24, fontWeight: 700, letterSpacing: 4 }}>
      HELLO, I’M
    </div>
    <div style={{ marginTop: 20, fontSize: 82, fontWeight: 700, letterSpacing: -3 }}>
      Emad Alashi
    </div>
    {/* <div style={{ marginTop: 24, color: "var(--muted)", fontSize: 29, fontWeight: 700 }}>
      Software Engineer · Architect · Public Speaker
    </div> */}
    <div style={{ marginTop: 22, fontSize: 35 }}>
      I design cloud-native, AI-powered systems.
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 48 }}>
      <div>
        <span style={{ color: "var(--muted)", fontSize: 24, fontWeight: 700, letterSpacing: 2, marginRight: 20 }}>BLOG</span>
        <span style={{ color: "var(--accent)", fontSize: 80, fontWeight: 700 }}>emadashi.com</span>
      </div>
      <div>
        <span style={{ color: "var(--muted)", fontSize: 24, fontWeight: 700, letterSpacing: 2, marginRight: 20 }}>LINKEDIN</span>
        <span style={{ color: "var(--accent)", fontSize: 50, fontWeight: 700 }}>linkedin.com<span style={{ fontSize: 80, fontWeight: 700 }}>/in/emadashi</span></span>
      </div>
    </div>
  </AbsoluteFill>
);
