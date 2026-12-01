import Token from "markdown-it/lib/token.mjs";
import { replaceTextTokens } from "./replaceTextTokens";

export const TIMESTAMP_STYLES = ["t", "T", "d", "D", "f", "F", "R"] as const;

export type TimestampStyle = (typeof TIMESTAMP_STYLES)[number];

export interface ParsedTimestamp {
  seconds: number;
  style: TimestampStyle;
}

export const timestampRegex = /<t:(-?\d{1,13})(?::([tTdDfFR]))?>/g;

const TIMESTAMP_PATTERN = new RegExp(`^${timestampRegex.source}$`);
const MAX_TIMESTAMP_SECONDS = 8_640_000_000_000;

export function parseTimestamp(raw: string): ParsedTimestamp | null {
  const match = TIMESTAMP_PATTERN.exec(raw);
  if (!match) return null;

  const seconds = Number(match[1]);
  if (Math.abs(seconds) > MAX_TIMESTAMP_SECONDS) return null;

  return { seconds, style: (match[2] as TimestampStyle | undefined) ?? "f" };
}

export function processTimestampTokens(tokens: Token[]) {
  replaceTextTokens(tokens, timestampRegex, (match) =>
    parseTimestamp(match[0]) ? new Token("timestamp", "", 0) : null,
  );
}
