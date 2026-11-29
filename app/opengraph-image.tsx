import { ImageResponse } from "next/og";

export const alt = "Portofolio Rendy Bresman S";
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
        <div style={{ fontSize: 28, color: "#a3a3a3" }}>Portofolio</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>
          Rendy Bresman S
        </div>
        <div style={{ fontSize: 36, color: "#a3a3a3", marginTop: 24 }}>
          Developer web: cepat, rapi, mudah digunakan
        </div>
      </div>
    ),
    size
  );
}