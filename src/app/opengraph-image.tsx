import { ImageResponse } from "next/og";

export const alt = "Salman Limbada — Software & Data Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          backgroundColor: "#0b1120",
          backgroundImage:
            "radial-gradient(circle at 12% 14%, rgba(56, 189, 248, 0.22), transparent 50%), radial-gradient(circle at 88% 86%, rgba(14, 165, 233, 0.16), transparent 50%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            color: "#38bdf8",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>salmanlimbada.vercel.app</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#f8fafc",
            }}
          >
            Salman Limbada
          </div>
          <div style={{ fontSize: "30px", color: "#94a3b8" }}>
            CS @ Ontario Tech University &apos;28 · Toronto, ON
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "28px",
            fontSize: "24px",
            color: "#cbd5e1",
          }}
        >
          <span>Incoming Data Engineer Intern @ TD Bank</span>
          <span style={{ color: "#38bdf8" }}>Full-Stack · Data · AI</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
