import Link from "next/link";
import { Suspense } from "react";
import { Bus, Clock3, Flame } from "lucide-react";
import { RecentReportRow } from "@/components/report/recent-report-row";
import { ExploreActionIcon, ReportActionIcon } from "@/components/ui/action-icons";
import { Button } from "@/components/ui/button";
import { InstagramIcon } from "@/components/ui/social-icons";
import { getCachedHomeSnapshot } from "@/lib/server/dashboard-cache";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { ROUTE_COLORS, ROUTE_LABELS, type Route } from "@/lib/domain/routes";
import type { Report } from "@/lib/domain/reports";
import { INSTAGRAM_URL } from "@/lib/social";
import { notFound } from "next/navigation";
import { connection } from "next/server";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = await getDictionary(lang);

  return <HomePageContent dictionary={dictionary} includeDemo={false} lang={lang} />;
}

// Exported so /demo can render the exact same home page with includeDemo set,
// instead of duplicating this page's logic.
export async function HomePageContent({
  dictionary,
  lang,
  includeDemo,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>;
  lang: Locale;
  includeDemo: boolean;
}) {
  const exploreHref = includeDemo ? "/demo/explorar" : `/${lang}/explorar`;

  return (
    <main className="home-page">
      <section className="mx-auto flex max-w-5xl flex-col px-4 pb-5 pt-7 sm:pt-12">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
          <TrainSilhouette />
          <h1 className="mx-auto max-w-md text-center text-[2.5rem] uppercase leading-[1.08] sm:text-5xl sm:leading-[1.08]">{dictionary.home.mission}</h1>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button asChild className="home-report-action min-h-0 justify-between rounded-md py-1.5 pl-3 pr-6 text-left text-white [&_*]:text-white" data-testid="home-report" variant="primary">
              <Link href={`/${lang}/reportar`}>
                <span>
                  <span className="font-display block text-xl leading-6">{dictionary.common.report}</span>
                  <span className="mt-px block text-xs font-normal opacity-90">{dictionary.home.reportDescription}</span>
                </span>
                <ReportActionIcon className="home-action-icon size-[1.875rem] text-white" />
              </Link>
            </Button>
            <Button asChild className="home-explore-action min-h-0 justify-between rounded-md py-1.5 pl-3 pr-6 text-left" data-testid="home-explore" variant="secondary">
              <Link href={exploreHref}>
                <span>
                  <span className="font-display block text-xl leading-6">{dictionary.common.explore}</span>
                  <span className="mt-px block text-xs font-normal opacity-80">{dictionary.home.exploreDescription}</span>
                </span>
                <ExploreActionIcon className="home-action-icon size-[1.875rem]" />
              </Link>
            </Button>
          </div>

          <a
            className="click-wave flex items-center gap-4 rounded-lg border-[3px] border-foreground bg-surface-raised p-4 text-foreground transition-colors duration-200 ease-out hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            data-testid="home-instagram"
            href={INSTAGRAM_URL}
            rel="me noreferrer"
            target="_blank"
          >
            <InstagramIcon className="size-12" />
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-5">{dictionary.common.instagramLabel}</span>
              <span className="font-display block break-words text-3xl leading-9 sm:text-4xl sm:leading-10">{dictionary.common.instagramHandle}</span>
            </span>
          </a>

          <p className="text-center text-sm text-muted" data-testid="home-involve">
            {dictionary.home.involvePrompt}{" "}
            <Link
              className="font-semibold text-foreground underline decoration-border underline-offset-2 transition-colors hover:decoration-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              href={`/${lang}/colaborar`}
            >
              {dictionary.home.involveLink}
            </Link>
          </p>

          <Suspense fallback={<HomeReportsSkeleton dictionary={dictionary} />}>
            <HomeReports dictionary={dictionary} includeDemo={includeDemo} locale={lang} />
          </Suspense>

          <p className="text-center text-xs text-muted">{dictionary.common.disclaimer}</p>
        </div>
      </section>
    </main>
  );
}

async function HomeReports({
  dictionary,
  locale,
  includeDemo,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>;
  locale: Locale;
  includeDemo: boolean;
}) {
  await connection();
  const dashboard = await getCachedHomeSnapshot(includeDemo);
  const recentReports = dashboard.recentReports;
  const topRecentRoutes = getTopRecentRoutes(recentReports);

  return (
    <>
      <a
        className="flex min-h-16 items-center gap-3 rounded-md bg-surface-raised p-3 transition duration-200 ease-out hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        data-testid="home-report-count-banner"
        href="#home-recent-reports"
      >
        <span className="font-display shrink-0 text-4xl leading-none tabular-nums sm:text-5xl" data-testid="home-report-count">{dashboard.reportsLastDay}</span>
        <span className="min-w-0 flex-1 text-pretty text-sm font-semibold leading-4 text-muted sm:text-base sm:leading-5">{dictionary.home.reportsInWindow}</span>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[var(--accent)] text-[var(--accent-contrast)]" data-testid="home-report-count-icon">
          <Bus aria-hidden="true" className="size-6" />
        </span>
      </a>

      <section className="scroll-mt-24 rounded-md border border-border bg-surface-raised p-4" aria-labelledby="home-recent-title" id="home-recent-reports">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold" id="home-recent-title">
            {dictionary.home.recentTitle}
          </h2>
          <Clock3 aria-hidden="true" className="size-4 text-muted" />
        </div>
        {recentReports.length > 0 ? (
          <>
            <div className="mt-3 flex items-center gap-x-3 overflow-hidden whitespace-nowrap">
              {topRecentRoutes.map(({ route, reports }) => (
                <span
                    className="inline-flex items-center font-mono text-xs font-semibold tabular-nums"
                  key={route}
                  style={{
                    color: ROUTE_COLORS[route].fill,
                  }}
                  >
                    {ROUTE_LABELS[route]}
                    <span className="mx-0.5 text-muted">·</span>
                    {reports}
                  </span>
              ))}
            </div>
            <div className="mt-3 flex max-h-[28rem] flex-col divide-y divide-border overflow-y-auto pr-1">
              {recentReports.map((report) => (
                <RecentReportRow dictionary={dictionary} key={report.id} locale={locale} report={report} />
              ))}
            </div>
          </>
        ) : (
          <div className="mt-4 flex items-start gap-3 rounded-md bg-surface p-3">
            <Flame aria-hidden="true" className="mt-0.5 size-5 text-heat-calor" />
            <div>
              <p className="font-semibold">{dictionary.home.noReports}</p>
              <p className="mt-1 text-sm text-muted">{dictionary.home.noReportsCopy}</p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

function HomeReportsSkeleton({ dictionary }: { dictionary: Awaited<ReturnType<typeof getDictionary>> }) {
  return (
    <>
      <div className="flex min-h-16 items-center gap-3 rounded-md bg-surface-raised p-3">
        <div className="h-12 w-16 animate-pulse rounded-sm bg-surface" />
        <div className="h-5 flex-1 animate-pulse rounded-sm bg-surface" />
        <div className="size-11 animate-pulse rounded-md bg-surface" />
      </div>
      <section className="scroll-mt-24 rounded-md border border-border bg-surface-raised p-4" aria-labelledby="home-recent-title" id="home-recent-reports">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold" id="home-recent-title">
            {dictionary.home.recentTitle}
          </h2>
          <Clock3 aria-hidden="true" className="size-4 text-muted" />
        </div>
        <div className="mt-4 flex flex-col gap-3">
          {Array.from({ length: 5 }, (_, index) => (
            <div className="h-12 animate-pulse rounded-sm bg-surface" key={index} />
          ))}
        </div>
      </section>
    </>
  );
}

function TrainSilhouette() {
  return <span aria-hidden="true" className="home-train-silhouette mx-auto mb-1 aspect-[900/369] w-full max-w-64 text-foreground" />;
}

function getTopRecentRoutes(reports: Report[]) {
  const counts = new Map<Route, number>();
  for (const report of reports) {
    counts.set(report.route, (counts.get(report.route) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([route, count]) => ({ route, reports: count }))
    .toSorted((a, b) => b.reports - a.reports || a.route.localeCompare(b.route));
}
