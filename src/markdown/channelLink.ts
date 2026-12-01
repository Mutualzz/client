import Token from "markdown-it/lib/token.mjs";
import { replaceTextTokens } from "./replaceTextTokens";

export const channelLinkRegex = /<#(\d+)>/g;

export function processChannelLinkTokens(tokens: Token[]) {
  replaceTextTokens(tokens, channelLinkRegex, (match) => {
    const channelToken = new Token("channel_link", "", 0);
    channelToken.attrSet("id", match[1]);
    return channelToken;
  });
}
