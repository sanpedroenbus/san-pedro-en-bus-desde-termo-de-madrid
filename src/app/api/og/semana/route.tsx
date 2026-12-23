/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { NextResponse, type NextRequest } from "next/server";
import { getProblemLabel } from "@/components/report/problem-label";
import { oklchToHex } from "@/lib/design/color";
import { SOCIAL_IMAGE_TOKENS as COLORS, STORY_IMAGE_TOKENS as T } from "@/lib/design/tokens";
import { getRangeWindow } from "@/lib/domain/ranges";
import { ROUTE_COLORS, ROUTE_LABELS } from "@/lib/domain/routes";
import { buildWeeklySummary } from "@/lib/domain/weekly-summary";
import { isLocale } from "@/lib/i18n/config";
import { formatDateRange, formatNumber } from "@/lib/i18n/format";
import { messages as esMessages } from "@/lib/i18n/messages/es";
import { getMetadataBase } from "@/lib/metadata";
import { getCachedExplorePageData } from "@/lib/server/dashboard-cache";

const WEEKLY_RANGE = "sevenDays";

// Inlined rather than fetched from the site's own origin: the renderer blocks
// private/loopback image URLs, which breaks local and LAN previews.
async function getLogoDataUri() {
  const svg = await readFile(join(process.cwd(), "public/icon.svg"));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

// Shareable 9:16 summary of the last 7 days, for Instagram stories and reels.
// Same rules as the dashboard: per-route counts lead, nothing is averaged or scored.
export async function GET(request: NextRequest) {
  const requestedLocale = request.nextUrl.searchParams.get("lang") ?? undefined;
  const queryKeys = [...request.nextUrl.searchParams.keys()];
  if (!isLocale(requestedLocale) || queryKeys.length !== 1 || queryKeys[0] !== "lang") {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  const locale = requestedLocale;
  const dictionary = esMessages;
  const copy = dictionary.weeklyCard;

  const now = new Date();
  const window = getRangeWindow(WEEKLY_RANGE, now);
  const [data, logoSrc] = await Promise.all([getCachedExplorePageData(WEEKLY_RANGE, "", "", false), getLogoDataUri()]);
  const summary = buildWeeklySummary(data.routeSummaries, data.problemSummaries);
  const maxRouteReports = summary.routes[0]?.reports ?? 0;
  const siteHost = getMetadataBase().host;

  const response = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: T.sectionGapPx,
          background: COLORS.background,
          color: COLORS.ink,
          padding: `${T.safePaddingBlockPx}px ${T.paddingInlinePx}px`,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: T.sectionGapPx }}>
          <div style={{ display: "flex", alignItems: "center", gap: T.stackGapPx * 2 }}>
            <img alt="" height={T.logoPx} src={logoSrc} width={T.logoPx} />
            <div style={{ fontSize: T.brandPx, fontWeight: 700 }}>{dictionary.common.appName}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: T.stackGapPx }}>
            <div style={{ fontSize: T.titlePx, fontWeight: 700, lineHeight: 1.1 }}>{copy.title}</div>
            <div style={{ fontSize: T.rangePx, color: COLORS.muted }}>{formatDateRange(window.start, window.end, locale)}</div>
          </div>

          {summary.totalReports === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: T.stackGapPx }}>
              <div style={{ fontSize: T.titlePx, fontWeight: 700 }}>{copy.emptyTitle}</div>
              <div style={{ fontSize: T.totalLabelPx, color: COLORS.muted, lineHeight: 1.3 }}>{copy.emptyBody}</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: T.sectionGapPx }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: T.stackGapPx * 2 }}>
                <div style={{ fontSize: T.totalPx, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.04em" }}>
                  {formatNumber(summary.totalReports, locale)}
                </div>
                <div style={{ fontSize: T.totalLabelPx, color: COLORS.muted }}>
                  {summary.totalReports === 1 ? copy.reportsLabelSingular : copy.reportsLabel}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: T.rowGapPx }}>
                <SectionTitle>{copy.routesTitle}</SectionTitle>
                {summary.routes.map((entry) => (
                  <div key={entry.route} style={{ display: "flex", alignItems: "center", gap: T.stackGapPx * 2 }}>
                    <div style={{ width: T.routeLabelWidthPx, fontSize: T.routeLabelPx, fontWeight: 700 }}>{ROUTE_LABELS[entry.route]}</div>
                    <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
                      <div
                        style={{
                          width: `${Math.max((entry.reports / maxRouteReports) * 100, 1)}%`,
                          minWidth: T.barMinWidthPx,
                          height: T.barHeightPx,
                          borderRadius: T.radiusPx,
                          background: oklchToHex(ROUTE_COLORS[entry.route].fill),
                        }}
                      />
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end", width: T.countWidthPx, fontSize: T.routeLabelPx, fontWeight: 700 }}>
                      {formatNumber(entry.reports, locale)}
                    </div>
                  </div>
                ))}
                {summary.otherRoutes ? (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: T.routeLabelPx, color: COLORS.muted }}>
                    <div>
                      {summary.otherRoutes.routes === 1 ? copy.otherRoute : copy.otherRoutes.replace("{routes}", String(summary.otherRoutes.routes))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end", width: T.countWidthPx, fontWeight: 700 }}>
                      {formatNumber(summary.otherRoutes.reports, locale)}
                    </div>
                  </div>
                ) : null}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: T.rowGapPx }}>
                <SectionTitle>{copy.problemsTitle}</SectionTitle>
                {summary.topProblems.map((entry) => (
                  <div key={entry.problem} style={{ display: "flex", justifyContent: "space-between", gap: T.stackGapPx * 3, fontSize: T.problemPx }}>
                    <div style={{ flex: 1, lineHeight: 1.25 }}>{getProblemLabel(dictionary, entry.problem)}</div>
                    <div style={{ fontWeight: 700 }}>{formatNumber(entry.reports, locale)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: T.stackGapPx * 2 }}>
          <div style={{ fontSize: T.footerPx, color: COLORS.muted, lineHeight: 1.3 }}>{copy.caveat}</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: T.stackGapPx,
              padding: T.stackGapPx * 2,
              borderRadius: T.radiusPx,
              background: COLORS.accent,
            }}
          >
            <div style={{ fontSize: T.ctaPx, fontWeight: 700 }}>{`${copy.cta} ${siteHost}`}</div>
            <div style={{ fontSize: T.footerPx }}>{dictionary.common.instagramHandle}</div>
          </div>
          <div style={{ fontSize: T.footerPx, color: COLORS.muted }}>{dictionary.common.disclaimer}</div>
        </div>
      </div>
    ),
    { width: T.width, height: T.height },
  );
  response.headers.set("Cache-Control", `public, s-maxage=${T.cacheSeconds}, stale-while-revalidate=${T.cacheSeconds}`);
  return response;
}

function SectionTitle({ children }: { children: string }) {
  return (
    <div style={{ fontSize: T.sectionTitlePx, color: COLORS.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
      {children}
    </div>
  );
}
