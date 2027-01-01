import type { CVLanguage, UILanguage } from "./schema";

const TR_MONTHS = [
  "Oca",
  "Şub",
  "Mar",
  "Nis",
  "May",
  "Haz",
  "Tem",
  "Ağu",
  "Eyl",
  "Eki",
  "Kas",
  "Ara",
];

const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatCVDate(value: string, lang: CVLanguage): string {
  const trimmed = value.trim();
  if (!trimmed) return "";

  const ym = /^(\d{4})-(\d{2})$/.exec(trimmed);
  if (ym) {
    const year = ym[1];
    const monthIdx = Number(ym[2]) - 1;
    const months = lang === "tr" ? TR_MONTHS : EN_MONTHS;
    const monthName = months[monthIdx];
    if (monthName) return `${monthName} ${year}`;
  }

  return trimmed;
}

export function formatDateRange(
  startDate: string,
  endDate: string,
  current: boolean,
  lang: CVLanguage
): string {
  const start = formatCVDate(startDate, lang);
  const end = current
    ? lang === "tr"
      ? "Devam ediyor"
      : "Present"
    : formatCVDate(endDate, lang);

  if (start && end) return `${start} – ${end}`;
  if (start) return start;
  if (end) return end;
  return "";
}

export function formatRelativeDate(iso: string, lang: UILanguage): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const now = Date.now();
  const diffSec = Math.round((now - date.getTime()) / 1000);

  if (diffSec < 60) return lang === "tr" ? "Az önce" : "Just now";
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) {
    return lang === "tr" ? `${diffMin} dk önce` : `${diffMin}m ago`;
  }
  const diffHour = Math.round(diffMin / 60);
  if (diffHour < 24) {
    return lang === "tr" ? `${diffHour} sa önce` : `${diffHour}h ago`;
  }
  const diffDay = Math.round(diffHour / 24);
  if (diffDay < 7) {
    return lang === "tr" ? `${diffDay} gün önce` : `${diffDay}d ago`;
  }

  return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatAbsoluteDateTime(iso: string, lang: UILanguage): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
