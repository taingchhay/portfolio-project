import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #f9d9cf 0%, #e9cfe6 50%, #c6b6e8 100%)",
          color: "#2b1b2e",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#b23a62" }}>PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ marginTop: 24, fontSize: 38, color: "#4a3350" }}>{profile.role}</div>
        </div>
        <div style={{ fontSize: 28, color: "#6c5c6b" }}>Flutter · Dart · Node.js · PostgreSQL · Phnom Penh</div>
      </div>
    ),
    size,
  );
}
