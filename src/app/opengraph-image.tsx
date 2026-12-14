import { ImageResponse } from "next/og";

export const alt = "Volunteer Connect: find volunteering opportunities across India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#faf8f4", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#0e6b74" /><circle cx="16" cy="20" r="7.5" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="24" cy="20" r="7.5" fill="none" stroke="#fff" strokeOpacity="0.72" strokeWidth="3" /><circle cx="20" cy="14.4" r="2.6" fill="#f2a93b" /></svg>
          <span style={{ fontSize: 40, color: "#0f1c2b", fontFamily: "sans-serif", fontWeight: 700 }}>Volunteer Connect</span>
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.05, color: "#0f1c2b", maxWidth: 980 }}>Give your time where it counts, and keep proof that it did.</div>
        <div style={{ display: "flex", gap: 16, fontSize: 28, color: "#586374", fontFamily: "sans-serif" }}>
          <span>Reviewed organisations</span><span>·</span><span>QR check-in</span><span>·</span><span>Verified hours</span>
        </div>
      </div>
    ),
    size,
  );
}
