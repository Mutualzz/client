import Token from "markdown-it/lib/token.mjs";

function createTextToken(content: string, level: number) {
  const textToken = new Token("text", "", 0);
  textToken.content = content;
  textToken.level = level;
  return textToken;
}

export function replaceTextTokens(
  tokens: Token[],
  pattern: RegExp,
  createToken: (match: RegExpMatchArray) => Token | null,
) {
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token.children) {
      replaceTextTokens(token.children, pattern, createToken);
      continue;
    }

    if (token.type !== "text") continue;

    const newTokens: Token[] = [];
    let lastIndex = 0;

    for (const match of token.content.matchAll(pattern)) {
      const replacement = createToken(match);
      if (!replacement) continue;

      const matchStart = match.index ?? 0;
      if (matchStart > lastIndex) {
        newTokens.push(
          createTextToken(
            token.content.slice(lastIndex, matchStart),
            token.level,
          ),
        );
      }

      replacement.content = match[0];
      replacement.level = token.level;
      newTokens.push(replacement);

      lastIndex = matchStart + match[0].length;
    }

    if (newTokens.length === 0) continue;

    if (lastIndex < token.content.length) {
      newTokens.push(
        createTextToken(token.content.slice(lastIndex), token.level),
      );
    }

    tokens.splice(i, 1, ...newTokens);
    i += newTokens.length - 1;
  }
}
