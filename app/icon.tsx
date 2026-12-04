import { ImageResponse } from "next/og";
import { X_ASPECT, X_BG, X_COLOR, X_POINTS, X_VIEWBOX } from "@/lib/brand/x-mark";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
  const markWidth = 124;

  return new ImageResponse(
    (
      <div
        style={{
          width: 192,
          height: 192,
          background: X_BG,
          borderRadius: 42,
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
