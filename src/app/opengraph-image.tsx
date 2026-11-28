import { ImageResponse } from "next/og";
import { HERO_COPY } from "@/lib/content";

export const dynamic = "force-static";

export const alt =
  "Deep Iron Labs — Private AI Systems & MCP Connections by Dhruv";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          color: "#FFFFFF",
          padding: "64px 72px",
          border: "2px solid #272727",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "4px",
              backgroundColor: "#E8B04B",
            }}
          />
          <span
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#F2CA7E",
              letterSpacing: "-0.02em",
            }}
          >
            Deep Iron Labs
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#F4F3EF",
            }}
          >
            {HERO_COPY.headlineA}
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              color: "#CBCCD2",
            }}
          >
            Private AI systems and MCP connections built by Dhruv for companies
            that can&apos;t gamble with confidential information.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #22262F",
            paddingTop: "24px",
            fontSize: 22,
            color: "#9396A1",
          }}
        >
          <span>No forms. No sales team. Message Dhruv directly.</span>
          <span style={{ color: "#E8B04B", fontWeight: 600 }}>
            Private AI &bull; MCP
          </span>
        </div>
      </div>
    ),
    size
  );
}
