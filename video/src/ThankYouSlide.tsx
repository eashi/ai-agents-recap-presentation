import { AbsoluteFill } from "remotion";
import { QRCodeSVG } from "qrcode.react";

type QrLinkProps = {
  label: string;
  url: string;
  displayUrl?: string;
  displaySlug?: string;
};

const QrLink: React.FC<QrLinkProps> = ({ label, url, displayUrl, displaySlug }) => (
  <div style={{ position: "relative", width: 648, height: 204, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", border: "2px solid var(--border)", borderRadius: 14, background: "var(--panel)", boxSizing: "border-box" }}>
    <div className="box-title" style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 2 }}>{label}</div>
    <div style={{ minWidth: 0, maxWidth: 390, overflowWrap: "anywhere" }}>
      {displayUrl && <div style={{ marginTop: 10, color: "var(--accent)", fontSize: 36, fontWeight: 700 }}>{displayUrl}</div>}
      {displaySlug && <div style={{ marginTop: 4, color: "var(--accent)", fontSize: 36, fontWeight: 700, whiteSpace: "nowrap" }}>{displaySlug}</div>}
    </div>
    <div style={{ flexShrink: 0, padding: 6, borderRadius: 8, background: "#ffffff" }}>
      <QRCodeSVG value={url} size={160} level="M" title={`${label} QR code`} />
    </div>
  </div>
);

export const ThankYouSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", top: 220, width: "100%", textAlign: "center", fontSize: 82, fontWeight: 700, letterSpacing: -3 }}>
      Thank You
    </div>
    <div style={{ position: "absolute", top: 370, left: 140, display: "flex", gap: 24 }}>
      <QrLink label="BLOG" url="https://emadashi.com" displayUrl="emadashi.com" />
      <QrLink label="LINKEDIN" url="https://www.linkedin.com/in/emadashi" displayUrl="linkedin.com/in/" displaySlug="emadashi" />
    </div>
  </AbsoluteFill>
);
