import { ImageResponse } from "next/og";

export const alt = "Nikos Lefakis - Full Stack Developer & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BLUE = "#16205b";
const CREAM = "#f4efe6";
const INK = "#0a0b12";
const ACID = "#ff6b57";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: INK, padding: "24px", fontFamily: "system-ui, sans-serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", background: BLUE, color: CREAM, border: `6px solid ${INK}`, borderRadius: "48px", padding: "56px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "26px", fontWeight: 700 }}>
            <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: ACID }} />
            Open to opportunities
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "132px", fontWeight: 800, lineHeight: 0.95, letterSpacing: "-5px" }}>
            <span>I build the</span>
            <span>whole product.</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", background: ACID, color: INK, border: `5px solid ${INK}`, borderRadius: "999px", padding: "10px 30px", fontSize: "32px", fontWeight: 800 }}>
              Nikos Lefakis · Full Stack Developer & AI Engineer
            </div>
            <span style={{ fontSize: "26px", fontWeight: 600 }}>nikoslefakis.vercel.app</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
