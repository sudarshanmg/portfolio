import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Rendered once at build time and served as a static PNG.
// Next wires it into og:image (and twitter:image via twitter-image.tsx).
export const alt = "Sudarshan: Systems Engineer. C/C++, Go, TypeScript.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK = ["C++", "Go", "Qt/QML", "Embedded Linux", "TypeScript", "Next.js"];

export default async function Image() {
  const acorn = await readFile(join(process.cwd(), "public/fonts/acorn.woff"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "linear-gradient(rgba(249,115,22,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        {/* Warm glow, mirrors the hero blob */}
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 420,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(249,115,22,0.22) 0%, rgba(249,115,22,0) 70%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              backgroundColor: "#f97316",
              color: "#000",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
              padding: "10px 20px",
              border: "4px solid #000",
              boxShadow: "6px 6px 0 #fafafa",
              transform: "rotate(-2deg)",
            }}
          >
            ./hello_world
          </div>
          <div style={{ display: "flex", color: "#737373", fontSize: 26 }}>sudarshanmg.vercel.app</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Acorn",
              fontSize: 168,
              lineHeight: 0.9,
              letterSpacing: -6,
              color: "#fff",
            }}
          >
            Sudar<span style={{ color: "#f97316" }}>shan</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 24, fontSize: 38 }}>
            <span style={{ color: "#fb923c", marginRight: 16 }}>&gt;</span>
            <span style={{ color: "#fafafa", fontWeight: 700 }}>Systems Engineer</span>
            <span style={{ width: 4, height: 40, marginLeft: 10, backgroundColor: "#fb923c" }} />
          </div>
          <div style={{ display: "flex", marginTop: 16, color: "#a3a3a3", fontSize: 26 }}>
            Bare-metal Qt/QML on embedded Linux to full-stack web platforms.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {STACK.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                backgroundColor: "#171717",
                color: "#fdba74",
                fontSize: 22,
                fontWeight: 700,
                textTransform: "uppercase",
                padding: "8px 16px",
                border: "3px solid #f97316",
                boxShadow: "4px 4px 0 #f97316",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Acorn", data: acorn, style: "normal", weight: 400 }],
    }
  );
}
