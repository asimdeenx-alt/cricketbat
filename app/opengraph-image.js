import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

/**
 * Default social-sharing card (text only, brand colours — no photos).
 * To use your own image instead, set IMAGES.og.default in lib/data/images.js.
 */
export const alt = `${SITE.name} – ${SITE.tagline}`;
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
          padding: "80px",
          background: "#020C1B",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#FF9500" }}>{SITE.name}</div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 800, lineHeight: 1, marginTop: 24 }}>Premium Cricket Bats</div>
        <div style={{ display: "flex", fontSize: 34, marginTop: 28, color: "rgba(255,255,255,0.7)" }}>
          English &amp; Kashmir willow · Protective gear · Complete kits
        </div>
      </div>
    ),
    size
  );
}
