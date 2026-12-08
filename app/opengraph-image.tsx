import { ImageResponse } from "next/og";
export const alt = "Raising a Joyful Kid with Priyanka Mumma";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#e4daf8", color: "#3d3456" }}>
      <div style={{ width: 140, height: 140, borderRadius: 70, background: "#ffe07d" }} />
      <div style={{ fontSize: 76, marginTop: 40 }}>Raising a Joyful Kid</div>
      <div style={{ fontSize: 40, marginTop: 16, color: "#6d5aa8" }}>with Priyanka Mumma</div>
    </div>,
    size,
  );
}
