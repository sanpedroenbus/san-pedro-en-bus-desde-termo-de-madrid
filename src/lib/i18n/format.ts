import type { Locale } from "./config";
import { APP_TIME_ZONE } from "@/lib/domain/time";

export function getIntlLocale(locale: Locale) {
  void locale;
  return "es-CR";
}

export function formatReportTime(date: Date, locale: Locale) {
  return date.toLocaleTimeString(getIntlLocale(locale), { hour: "2-digit", minute: "2-digit", timeZone: APP_TIME_ZONE });
}

export function formatReportDateTime(date: Date, locale: Locale) {
  return date.toLocaleDateString(getIntlLocale(locale), {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: APP_TIME_ZONE,
  });
}

// "2029-08-28" -> "28 de agosto de 2029". Noon UTC keeps the calendar day in Costa Rica's UTC-6.
export function formatLongDate(isoDate: string, locale: Locale) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString(getIntlLocale(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: APP_TIME_ZONE,
  });
}

// "4 – 10 nov 2026", in Costa Rica time.
export function formatDateRange(start: Date, end: Date, locale: Locale) {
  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: APP_TIME_ZONE,
  }).formatRange(start, end);
}

export function formatNumber(value: number, locale: Locale, options: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat(getIntlLocale(locale), {
    maximumFractionDigits: 2,
    ...options,
  }).format(value);
}

export function formatRelativeReportAge(date: Date | null, locale: Locale, emptyLabel: string, now = new Date()) {
  void locale;
  if (!date) return emptyLabel;
  const minutes = Math.max(0, Math.round((now.getTime() - date.getTime()) / 60_000));
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  return `${hours}h`;
}
