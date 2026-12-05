import { stripMarkdownSuffix, urlRegex } from "@mutualzz/validators";
import Token from "markdown-it/lib/token.mjs";

export { stripMarkdownSuffix, urlRegex };

export const ESCAPED_LINK_ATTRIBUTE = "data-escaped";

const mergeEscapedLinkStart = (tokens: Token[], index: number) => {
  const token = tokens[index];
  const next = tokens[index + 1];
  if (
    token.type !== "text_special" ||
    token.content !== "\\h" ||
    next?.type !== "text" ||
    !/^ttps?:\/\//.test(next.content)
  )
    return;

  const merged = new Token("text", "", 0);
  merged.content = `h${next.content}`;
  merged.level = token.level;
  merged.meta = { escapedLinkStart: true };
  tokens.splice(index, 2, merged);
};

export function processLinkTokens(tokens: Token[]) {
  for (let i = 0; i < tokens.length; i++) {
    mergeEscapedLinkStart(tokens, i);
    const token = tokens[i];

    if (token.type === "text") {
      const content = token.content;
      urlRegex.lastIndex = 0;
      if (!urlRegex.test(content)) {
        continue;
      }

      let lastIndex = 0;
      let match;

      const newTokens: Token[] = [];
      urlRegex.lastIndex = 0;

      while ((match = urlRegex.exec(content))) {
        if (match.index > lastIndex) {
          const textToken = new Token("text", "", 0);
          textToken.content = content.slice(lastIndex, match.index);
          textToken.level = token.level;
          newTokens.push(textToken);
        }

        const linkToken = new Token("link", "", 0);
        const rawUrl = match[0];
        const url = stripMarkdownSuffix(rawUrl, content.slice(0, match.index));
        const strippedSuffix = rawUrl.slice(url.length);

        linkToken.content = url;
        linkToken.attrSet("href", url);
        if (match.index === 0 && token.meta?.escapedLinkStart)
          linkToken.attrSet(ESCAPED_LINK_ATTRIBUTE, "true");
        linkToken.level = token.level;
        newTokens.push(linkToken);

        if (strippedSuffix) {
          const suffixToken = new Token("text", "", 0);
          suffixToken.content = strippedSuffix;
          suffixToken.level = token.level;
          newTokens.push(suffixToken);
        }

        lastIndex = match.index + rawUrl.length;
      }

      if (lastIndex < content.length) {
        const textToken = new Token("text", "", 0);
        textToken.content = content.slice(lastIndex);
        textToken.level = token.level;
        newTokens.push(textToken);
      }

      if (newTokens.length > 0) {
        tokens.splice(i, 1, ...newTokens);
        i += newTokens.length - 1;
      }
    } else if (token.children) {
      processLinkTokens(token.children);
    }
  }
}
