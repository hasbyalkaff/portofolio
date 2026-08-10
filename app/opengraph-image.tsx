import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

/**
 * Open Graph card, generated at build time. Ref: docs/architecture.md §8.2
 *
 * Generated rather than designed in a tool so it cannot drift from the
 * content: the name, role, tagline and stack all come from src/content/, so
 * editing the CV projection updates the link preview on the next deploy.
 *
 * Colours are restated as literals because Satori has no access to the
 * stylesheet and does not resolve CSS custom properties. They mirror the
 * tokens in globals.css; keep them in step.
 */

export const alt = `${profile.name} — ${profile.role}. ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLOR = {
  bg: "#0d1117",
  fg: "#e6edf3",
  fgMuted: "#8b949e",
  border: "#30363d",
  accent: "#6366f1",
  accentText: "#818cf8",
} as const;

export default async function Image() {
  // process.cwd() is the project root during the build.
  const [regular, semibold] = await Promise.all([
    readFile(join(process.cwd(), "assets/Inter-400.woff")),
    readFile(join(process.cwd(), "assets/Inter-600.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: COLOR.bg,
          // Same off-axis bloom as the hero, so the card and the page it
          // links to read as one thing.
          backgroundImage: `radial-gradient(900px 620px at 8% -20%, ${COLOR.accent}38, ${COLOR.bg} 70%)`,
          padding: "0 80px",
          fontFamily: "Inter",
          // A single accent rule anchors the composition to the left, which
          // is where the page's own hero is aligned.
          borderLeft: `10px solid ${COLOR.accent}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            border: `1px solid ${COLOR.accent}`,
            borderRadius: 999,
            padding: "10px 22px",
            fontSize: 24,
            fontWeight: 400,
            color: COLOR.accentText,
          }}
        >
          {profile.availability}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 34,
            fontSize: 104,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            color: COLOR.fg,
          }}
        >
          {profile.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 40,
            fontWeight: 600,
            color: COLOR.fg,
          }}
        >
          {profile.role}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 14,
            maxWidth: 900,
            fontSize: 27,
            fontWeight: 400,
            lineHeight: 1.45,
            color: COLOR.fgMuted,
          }}
        >
          {profile.tagline}
        </div>

        <div style={{ display: "flex", marginTop: 44, gap: 12 }}>
          {profile.techPills.map((pill) => (
            <div
              key={pill}
              style={{
                display: "flex",
                border: `1px solid ${COLOR.border}`,
                borderRadius: 999,
                padding: "9px 20px",
                fontSize: 23,
                fontWeight: 400,
                color: COLOR.fgMuted,
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, style: "normal", weight: 400 },
        { name: "Inter", data: semibold, style: "normal", weight: 600 },
      ],
    },
  );
}
