const DATE_TIME = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  hour: "numeric",
  hour12: false,
  minute: "2-digit",
  month: "short",
});

const NUMBER = new Intl.NumberFormat("en-US");

export function formatDateTime(iso: string): string {
  return DATE_TIME.format(new Date(iso));
}

export function formatNumber(value: number): string {
  return NUMBER.format(value);
}
