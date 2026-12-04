import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const montserrat900 = await readFile(join(process.cwd(), "public/fonts/montserrat-900.ttf"));
  const logo = await readFile(join(process.cwd(), "public/logo/nexari-wordmark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#040F17",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 50% 0%, rgba(30,150,252,0.25), transparent 60%)",
            display: "flex",
          }}
        />
        <img src={logoSrc} alt="Nexari" width={420} height={110} />
        <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#AEC1C9", fontWeight: 500 }}>
          Weby a webové aplikace, které mají důvod existovat.
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Montserrat", data: montserrat900, weight: 900, style: "normal" }] }
  );
}
