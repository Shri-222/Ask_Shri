import { ImageResponse } from "next/og";

export const alt = "Shreyash Chougale - Full Stack, React Native and AI Application Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background:
          "radial-gradient(circle at 78% 20%, #4c1d954d, transparent 34%), linear-gradient(145deg, #09090b, #111827)",
        color: "#f8fafc",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        padding: "76px",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px", width: "100%" }}>
        <div style={{ color: "#a78bfa", display: "flex", fontSize: 24, letterSpacing: 3 }}>
          TALK TO SHRI / DEVELOPER PORTFOLIO
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
            marginTop: 28,
          }}
        >
          Shreyash Chougale
        </div>
        <div
          style={{
            color: "#cbd5e1",
            display: "flex",
            fontSize: 34,
            lineHeight: 1.3,
            marginTop: 22,
          }}
        >
          Full Stack, React Native and AI Application Developer
        </div>
        <div style={{ display: "flex", gap: 18, marginTop: 44 }}>
          <span style={{ border: "1px solid #ffffff24", borderRadius: 999, padding: "12px 20px" }}>
            8 months / E-Sutra internship
          </span>
          <span
            style={{
              border: "1px solid #a78bfa55",
              borderRadius: 999,
              color: "#c4b5fd",
              padding: "12px 20px",
            }}
          >
            Available for junior roles
          </span>
        </div>
      </div>
    </div>,
    size,
  );
}
