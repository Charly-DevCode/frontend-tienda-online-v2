export function formatDateOnly(dateStr?: string | null, locale = "es-AR") {
  if (!dateStr) return "";

  const datePart = String(dateStr).split("T")[0].slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);
  if (!match) return String(dateStr);

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(year, month, day));
}