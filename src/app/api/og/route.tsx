/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { NextResponse, type NextRequest } from "next/server";
import { SOCIAL_IMAGE_TOKENS as T } from "@/lib/design/tokens";
import { isLocale } from "@/lib/i18n/config";
import { messages as esMessages } from "@/lib/i18n/messages/es";
import { getMetadataBase } from "@/lib/metadata";

// The link preview people see when the site is shared: the printed flyer in
// miniature. Font and drawing are read from disk (next.config.ts ships them with
// this function) because the renderer blocks private/loopback image URLs.
export async function GET(request: NextRequest) {
  const requestedLocale = request.nextUrl.searchParams.get("lang") ?? undefined;
  const queryKeys = [...request.nextUrl.searchParams.keys()];
  if (!isLocale(requestedLocale) || queryKeys.length !== 1 || queryKeys[0] !== "lang") {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  const dictionary = esMessages;
  const [anton, bus] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/Anton-Regular.ttf")),
    readFile(join(process.cwd(), "public/landing-bus.png")),
  ]);

  const response = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: T.accent,
          color: T.ink,
          padding: `${T.paddingBlockPx}px ${T.paddingInlinePx}px`,
          fontFamily: "Anton",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              background: T.ink,
              color: T.surface,
              borderRadius: T.radiusPx,
              padding: `${T.labelPaddingBlockPx}px ${T.labelPaddingInlinePx}px`,
              fontSize: T.brandPx,
            }}
          >
            {dictionary.common.appName}
          </div>
          <div style={{ display: "flex", fontSize: T.hostPx }}>{getMetadataBase().host}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", width: T.headlineWidthPx, fontSize: T.headlinePx, lineHeight: T.headlineLineHeight, textTransform: "uppercase" }}>
            {dictionary.home.mission}
          </div>
          <img alt="" height={T.busHeightPx} src={`data:image/png;base64,${bus.toString("base64")}`} width={T.busWidthPx} />
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: T.labelPaddingInlinePx,
              background: T.surface,
              border: `${T.borderPx}px solid ${T.ink}`,
              borderRadius: T.radiusPx,
              padding: `${T.labelPaddingBlockPx}px ${T.labelPaddingInlinePx}px`,
              fontSize: T.handlePx,
            }}
          >
            {/* Same drawing as InstagramIcon, which relies on Tailwind classes the renderer lacks. */}
            <svg fill="none" height={T.handlePx} stroke={T.ink} strokeLinecap="round" strokeWidth={2} viewBox="0 0 24 24" width={T.handlePx}>
              <rect height="20" rx="5" width="20" x="2" y="2" />
              <circle cx="12" cy="12" r="4" />
              <path d="M17.5 6.5h.01" />
            </svg>
            {dictionary.common.instagramHandle}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", width: T.disclaimerWidthPx, fontSize: T.disclaimerPx, textAlign: "right" }}>
            {dictionary.common.disclaimer}
          </div>
        </div>
      </div>
    ),
    {
      width: T.width,
      height: T.height,
      fonts: [{ name: "Anton", data: anton, weight: 400, style: "normal" }],
    },
  );
  response.headers.set("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  return response;
}
