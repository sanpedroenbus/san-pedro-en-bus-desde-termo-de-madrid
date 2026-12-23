import type { ProblemSummary, RouteSummary } from "./dashboard";

export const WEEKLY_SUMMARY_LIMITS = {
  routes: 5,
  topProblems: 3,
} as const;

export type WeeklySummary = {
  totalReports: number;
  // Most-reported routes first, so the worst routes are always the ones shown.
  // Never averaged or scored: per-route counts lead (PRODUCT.md).
  routes: RouteSummary[];
  // Routes past the limit, summed so every report is still accounted for.
  otherRoutes: { routes: number; reports: number } | null;
  topProblems: ProblemSummary[];
};

// Shapes dashboard modules into the shareable weekly card. Plain counts only.
// Each report belongs to exactly one route, so summing routes gives the total.
export function buildWeeklySummary(routeSummaries: RouteSummary[], problemSummaries: ProblemSummary[]): WeeklySummary {
  const reported = routeSummaries
    .filter((summary) => summary.reports > 0)
    .toSorted((a, b) => b.reports - a.reports || a.route.localeCompare(b.route));
  const rest = reported.slice(WEEKLY_SUMMARY_LIMITS.routes);
  const topProblems = problemSummaries
    .filter((summary) => summary.reports > 0)
    .toSorted((a, b) => b.reports - a.reports || a.problem.localeCompare(b.problem))
    .slice(0, WEEKLY_SUMMARY_LIMITS.topProblems);

  return {
    totalReports: sumReports(reported),
    routes: reported.slice(0, WEEKLY_SUMMARY_LIMITS.routes),
    otherRoutes: rest.length > 0 ? { routes: rest.length, reports: sumReports(rest) } : null,
    topProblems,
  };
}

function sumReports(summaries: RouteSummary[]) {
  return summaries.reduce((total, summary) => total + summary.reports, 0);
}
