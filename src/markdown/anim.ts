import type Token from "markdown-it/lib/token.mjs";
import { MARKDOWN_TEXT_ANIMATIONS } from "@mutualzz/types";
import { processTagTokens } from "./tags";

export const ANIM_RE = /\[anim=([^\]]+)\]([\s\S]*?)\[\/anim\]/gi;
export const ANIM_CLOSE = "[/anim]";

export const resolveMarkdownTextAnimation = (input: string): string | null => {
  const value = input.trim().toLowerCase();
  return (MARKDOWN_TEXT_ANIMATIONS as readonly string[]).includes(value)
    ? value
    : null;
};

export function processAnimTokens(children: Token[]) {
  processTagTokens(children, {
    name: "anim",
    resolve: resolveMarkdownTextAnimation,
  });
}
