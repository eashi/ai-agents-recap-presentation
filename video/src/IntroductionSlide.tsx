import { AbsoluteFill } from "remotion";
import { QRCodeSVG } from "qrcode.react";

type QrLinkProps = {
  label: string;
  url: string;
  displayUrl?: string;
  displaySlug?: string;
};

const QrLink: React.FC<QrLinkProps> = ({ label, url, displayUrl, displaySlug }) => (
  <div style={{ width: 648, height: 204, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", border: "2px solid var(--border)", borderRadius: 14, background: "var(--panel)", boxSizing: "border-box" }}>
    <div style={{ minWidth: 0, maxWidth: 390, overflowWrap: "anywhere" }}>
      <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 2 }}>{label}</div>
      {displayUrl && <div style={{ marginTop: 10, color: "var(--accent)", fontSize: 36, fontWeight: 700 }}>{displayUrl}</div>}
      {displaySlug && <div style={{ marginTop: 4, color: "var(--accent)", fontSize: 36, fontWeight: 700, whiteSpace: "nowrap" }}>{displaySlug}</div>}
    </div>
    <div style={{ flexShrink: 0, padding: 6, borderRadius: 8, background: "#ffffff" }}>
      <QRCodeSVG value={url} size={160} level="M" title={`${label} QR code`} />
    </div>
  </div>
);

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
    <div style={{ marginTop: 24, color: "var(--muted)", fontSize: 29, fontWeight: 700 }}>
      Software Engineer · Architect · Public Speaker
    </div>
    <div style={{ marginTop: 22, fontSize: 35 }}>
      I design cloud-native, AI-powered systems.
    </div>
    <div style={{ display: "flex", gap: 24, marginTop: 65 }}>
      <QrLink label="WEBSITE" url="https://emadashi.com" displayUrl="emadashi.com" />
      <QrLink label="LINKEDIN" url="https://www.linkedin.com/in/emadashi" displayUrl="linkedin.com/in/" displaySlug="emadashi" />
    </div>
  </AbsoluteFill>
);
