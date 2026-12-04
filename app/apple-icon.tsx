import { ImageResponse } from "next/og";
import { X_ASPECT, X_BG, X_COLOR, X_POINTS, X_VIEWBOX } from "@/lib/brand/x-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const markWidth = 112;

  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: X_BG,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={markWidth} height={markWidth / X_ASPECT} viewBox={X_VIEWBOX}>
          {X_POINTS.map((points) => (
            <polygon key={points} points={points} fill={X_COLOR} />
          ))}
        </svg>
      </div>
    ),
    size
  );
}
