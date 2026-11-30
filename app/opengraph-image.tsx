import { ImageResponse } from "next/og";

export const alt = "Rendy Bresman S's portfolio";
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
          justifyContent: "center",
          padding: 80,
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ fontSize: 28, color: "#a3a3a3" }}>Portfolio</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>
          Rendy Bresman S
        </div>
        <div style={{ fontSize: 36, color: "#a3a3a3", marginTop: 24 }}>
          Web developer: fast, clean, easy to use
        </div>
      </div>
    ),
    size
  );
}