import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Mohit Aggarwal — Software engineer in Jammu, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/assets/mohit-story.jpg"));
  return new ImageResponse(
    (
      <div style={{
        display: "flex", width: "100%", height: "100%", alignItems: "center",
        justifyContent: "space-between", padding: "72px 94px", background: "#102f27", color: "#f8f5eb",
      }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: "#efbe73" }}>JAMMU, INDIA</div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 104, letterSpacing: -5, lineHeight: 1, fontWeight: 700 }}>
            Mohit
          </div>
          <div style={{ display: "flex", fontSize: 104, letterSpacing: -5, lineHeight: 1, fontWeight: 700 }}>
            Aggarwal<span style={{ color: "#efbe73" }}>.</span>
          </div>
          <div style={{ fontSize: 30, marginTop: 40 }}>Software Engineer · AI &amp; Automation</div>
        </div>
        <div style={{ display: "flex", padding: 12, background: "#f8f5eb", transform: "rotate(4deg)" }}>
          {/* ImageResponse renders its own image bytes at build time. */}
          <img alt="" src={`data:image/jpeg;base64,${photo.toString("base64")}`} width={340} height={425} />
        </div>
      </div>
    ),
    size,
  );
}
