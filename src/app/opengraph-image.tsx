import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Shree Karni Cargo — Reliable Transport & Cargo Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "assets/og-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFFFF" }}>
        <div style={{ width: 470, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logoSrc} width={400} height={174} />
        </div>
        <div
          style={{
            flex: 1,
            background: "#082B50",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 64px",
            color: "white",
            borderLeft: "10px solid #FF6900",
          }}
        >
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#FF6900", fontWeight: 700 }}>
            TRANSPORT | LOGISTICS | SUPPLY CHAIN
          </div>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, marginTop: 22 }}>
            Moving Your Business Forward, One Delivery at a Time.
          </div>
          <div style={{ fontSize: 24, marginTop: 26, color: "rgba(255,255,255,0.7)" }}>
            FTL · PTL · Commercial · Industrial · Door-to-Door
          </div>
        </div>
      </div>
    ),
    size,
  );
}
