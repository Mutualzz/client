import type { TranslateFn } from "./customStatus";

export const SLOWMODE_OPTIONS_SECONDS = [
  0, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 21600,
] as const;

export function formatSlowmodeDuration(seconds: number, t: TranslateFn) {
  if (seconds >= 3600 && seconds % 3600 === 0)
    return t("duration.hours", { count: seconds / 3600 });
  if (seconds >= 60 && seconds % 60 === 0)
    return t("duration.minutes", { count: seconds / 60 });
  return t("duration.seconds", { count: seconds });
}

export function formatSlowmodeCountdown(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const paddedSeconds = seconds.toString().padStart(2, "0");

  if (hours > 0)
    return `${hours}:${minutes.toString().padStart(2, "0")}:${paddedSeconds}`;
  return `${minutes}:${paddedSeconds}`;
}

export function getRetryAfterSeconds(error: unknown): number | null {
  if (!error || typeof error !== "object") return null;

  const errors = (error as { errors?: unknown }).errors;
  if (!Array.isArray(errors)) return null;

  const retryAfterEntry = errors.find(
    (entry): entry is { path: string; message: string } =>
      !!entry &&
      typeof entry === "object" &&
      (entry as { path?: unknown }).path === "retryAfter",
  );
  const seconds = Number(retryAfterEntry?.message);

  return Number.isFinite(seconds) && seconds > 0 ? seconds : null;
}
