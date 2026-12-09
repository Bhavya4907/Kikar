import { ImageResponse } from "next/og";

export const alt = "Kikar AI — Discord-Style AI Servers, Live Radar & Digital Replicas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #0b0d11 0%, #0f1115 55%, #161b2e 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#e6e8ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: "rgba(124, 147, 236, 0.18)",
                border: "2px solid rgba(124, 147, 236, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7c93ec"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
              </svg>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 30, fontWeight: 800 }}>
              <span>KIKAR</span>
              <span style={{ color: "#7c93ec" }}>AI</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(124, 147, 236, 0.15)",
              border: "1px solid rgba(124, 147, 236, 0.4)",
              color: "#7c93ec",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Start Chatting Free
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 62, fontWeight: 800, lineHeight: 1.08, color: "#ffffff" }}>
            <span>Multiplayer&nbsp;</span>
            <span style={{ color: "#7c93ec" }}>AI Chat</span>
            <span>&nbsp;&amp; Offline Twins</span>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#9aa1ad", lineHeight: 1.4 }}>
            Summon custom @bots inside group servers or 1-on-1 DMs, match live strangers on Radar, and talk in WebRTC Voice Lounges.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["@ai Co-Pilot", "Custom @bots", "Digital Replicas", "WebRTC Voice"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                fontSize: 20,
                fontWeight: 600,
                color: "#e6e8ec",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
