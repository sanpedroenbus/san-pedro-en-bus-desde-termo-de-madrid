import { describe, expect, it } from "vitest";
import type { ProblemSummary, RouteSummary } from "./dashboard";
import { buildWeeklySummary, WEEKLY_SUMMARY_LIMITS } from "./weekly-summary";

const route = (name: RouteSummary["route"], reports: number): RouteSummary => ({ route: name, reports, unitsReported: 0, latestReportAt: null });
const problem = (name: ProblemSummary["problem"], reports: number): ProblemSummary => ({ problem: name, reports });

describe("buildWeeklySummary", () => {
  it("lists only routes with reports, most-reported first, and totals them", () => {
    const summary = buildWeeklySummary([route("CEDROS", 2), route("SABANILLA", 0), route("GRANADILLA", 5), route("CARMIOL", 2)], []);
    expect(summary.routes.map((entry) => entry.route)).toEqual(["GRANADILLA", "CARMIOL", "CEDROS"]);
    expect(summary.totalReports).toBe(9);
    expect(summary.otherRoutes).toBeNull();
  });

  it("keeps the most-reported routes and sums the rest, so the total still adds up", () => {
    const names = ["LA_CAMPINA", "GRANADILLA", "SAN_RAMON", "SABANILLA", "SALITRILLOS", "VARGAS_ARAYA", "BARRIO_PINTO"] as const;
    const summary = buildWeeklySummary(names.map((name, index) => route(name, index + 1)), []);
    expect(summary.routes).toHaveLength(WEEKLY_SUMMARY_LIMITS.routes);
    expect(summary.routes[0]).toMatchObject({ route: "BARRIO_PINTO", reports: 7 });
    expect(summary.otherRoutes).toEqual({ routes: 2, reports: 3 });
    expect(summary.totalReports).toBe(28);
  });

  it("keeps the top problems with reports, ties broken by id", () => {
    const summary = buildWeeklySummary(
      [],
      [problem("olia_mal_sucio", 1), problem("hacinados", 4), problem("volumen_molesto", 0), problem("no_hizo_parada", 1), problem("acoso", 2)],
    );
    expect(summary.topProblems).toHaveLength(WEEKLY_SUMMARY_LIMITS.topProblems);
    expect(summary.topProblems.map((entry) => entry.problem)).toEqual(["hacinados", "acoso", "no_hizo_parada"]);
  });

  it("is empty when nothing was reported", () => {
    expect(buildWeeklySummary([route("CEDROS", 0)], [problem("hacinados", 0)])).toEqual({ totalReports: 0, routes: [], otherRoutes: null, topProblems: [] });
  });
});
