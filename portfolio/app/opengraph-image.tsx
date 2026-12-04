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
          background: "#14213d",
          color: "#f6f3ec",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#8fb0ee" }}>PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ marginTop: 24, fontSize: 38, color: "#c9d3ea" }}>{profile.role}</div>
        </div>
        <div style={{ fontSize: 28, color: "#9aa3b8" }}>Flutter · React · Node.js · PostgreSQL</div>
      </div>
    ),
    size,
  );
}
