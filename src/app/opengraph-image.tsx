import { ImageResponse } from "next/og";

export const alt = "Volunteer Connect: find volunteering opportunities across India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#2f3fe0", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 40 40"><path d="M12 0H28A12 12 0 0 1 40 12V28A12 12 0 0 1 28 40H0V12A12 12 0 0 1 12 0Z" fill="#fff" /><path d="M9 21.5 L16 28.5 L25.2 17" fill="none" stroke="#2f3fe0" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" /><circle cx="29.4" cy="11.4" r="4.4" fill="#ff6b45" /></svg>
          <span style={{ fontSize: 40, fontWeight: 700 }}>Volunteer Connect</span>
        </div>
        <div style={{ fontSize: 80, lineHeight: 1.02, fontWeight: 800, letterSpacing: -2, maxWidth: 1000 }}>Give your time where it counts, and keep proof that it did.</div>
        <div style={{ display: "flex", gap: 16, fontSize: 28, color: "#dfe3ff" }}>
          <span>Reviewed organisations</span><span>·</span><span>Rotating QR check-in</span><span>·</span><span>Host-confirmed hours</span>
        </div>
      </div>
    ),
    size,
  );
}
