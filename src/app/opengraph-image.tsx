import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "미술마을 미술학원";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#141414";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffc72c",
          color: INK,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "52px 64px 0" }}>
          <div style={{ fontSize: 104, fontWeight: 900, letterSpacing: "-2px", lineHeight: 1.15, WebkitTextStroke: `5px ${INK}` }}>
            미술마을 미술학원
          </div>
          <div style={{ fontSize: 40, marginTop: 10, WebkitTextStroke: `1.5px ${INK}` }}>
            아이들의 창의력이 자라는 곳, 대구 수성구
          </div>
        </div>

        {/* 로고의 네 집: 스케치북, 연필, 물통, 팔레트 */}
        <svg width="1200" height="330" viewBox="0 0 1200 330" fill="none" stroke={INK} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
          <path d="M0 330V120H300V330Z" fill="#f4634a" />
          <path d="M50 105v30M116 105v30M183 105v30M250 105v30" strokeWidth="18" />
          <path d="M300 330V150L450 10L600 150V330Z" fill="#ffffff" />
          <path d="M300 330V150Q337 122 375 150Q412 122 450 150Q487 122 525 150Q562 122 600 150V330Z" fill="#6aaef0" />
          <path d="M408 49L450 10L492 49Z" fill={INK} />
          <path d="M600 330V90H900V330Z" fill="#ffffff" />
          <path d="M600 330V172L650 152L700 172L750 152L800 172L850 152L900 172V330Z" fill="#35b98f" />
          <path d="M900 330V200A150 150 0 0 1 1200 200V330Z" fill="#b592e4" />
          <circle cx="1105" cy="165" r="24" fill="#ffffff" />
          <path d="M0 325H1200" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
