export * from "./utils/activityDisplay";
export { adaptColors, applyAdaptiveThemeValues } from "./utils/adaptation";
export { isCallNoticeMessage } from "./utils/callNoticeMessage";
export { isChannelPinnedMessage } from "./utils/channelPinnedMessage";
export { createCodec, type Codec, type Encoding } from "./utils/codec";
export {
  createCompressor,
  type Compression,
  type Compressor,
} from "./utils/compressor";
export {
  formatCustomStatusClearLabel,
  formatCustomStatusPlain,
  getCustomActivity,
  getCustomStatusSnapshot,
  getNonCustomActivities,
  hasCustomStatusContent,
  hasStatusEmoji,
  type TranslateFn,
} from "./utils/customStatus";
export { calendarStrings } from "./utils/i18n";
export {
  COSMETIC_TEMPLATES,
  type CosmeticTemplate,
} from "./utils/cosmeticTemplates";
export {
  isOnlyInviteUrl,
  shouldHideInviteUrlContent,
} from "./utils/inviteLinks";
export * from "./utils/minecraft";
export * from "./minecraft/inventory";
export {
  buildCommentThreads,
  COMMENTS_PAGE_SIZE,
  getCommentPlainText,
  getOldestCommentId,
  REPLY_PREVIEW_COUNT,
  type CommentLike,
  type CommentSort,
  type CommentThread,
} from "./utils/postComments";
export {
  applyReactionAdd,
  applyReactionRemove,
  applyReactionRemoveEmoji,
  expressionToReactionEmoji,
  pickerEmojiToReactionEmoji,
  reactionEmojiToBody,
  reactionEmojisMatch,
  unifiedToEmoji,
  type ReactionExpression,
  type ReactionPickerEmoji,
} from "./utils/reactions";
export { formatRestError, parseXhrJson } from "./utils/restError";
export {
  formatSlowmodeCountdown,
  formatSlowmodeDuration,
  getRetryAfterSeconds,
  SLOWMODE_OPTIONS_SECONDS,
} from "./utils/slowmode";
export { getSpaceLockdownMessage } from "./utils/spaceLockdown";
export {
  hasSpaceBackgroundOverride,
  hasSpaceProfileOverrides,
  mergeSpaceProfile,
  type SpaceProfileMemberFields,
} from "./utils/spaceProfile";
export { default as Snowflake } from "./utils/Snowflake";
export {
  isSystemMessageType,
  isSystemUser,
  SYSTEM_USER_ID,
} from "./utils/systemUser";
export { createSystemMessage } from "./utils/systemMessage";
export {
  STATUS_DURATION_OPTIONS,
  type StatusDurationOption,
  IDLE_THRESHOLD_OPTIONS,
  type IdleThresholdOption,
} from "./utils/statusDurations";
export {
  getMessageGroupGapMs,
  getMessageLayoutNativeStyles,
  MESSAGE_GROUP_GAP_MS,
  shouldShowMessageAvatar,
  type MessageLayoutNativeStyles,
} from "./utils/messageLayoutCore";
export { formatVoiceElapsed, getChannelOccupiedAt } from "./utils/voiceElapsed";
export {
  applyOverwriteState,
  applyState,
  buildOverwriteDraftMap,
  createEmptyOverwriteDraft,
  draftsEqual,
  getDirtyOverwriteKeys,
  getOverwriteState,
  getState,
  makeKey,
  makeOverwriteKey,
  overwriteDraftsEqual,
  overwriteKey,
  parseKey,
  parseOverwriteKey,
  serializeOverwriteDraft,
  toggleOverwriteState,
  type OverwriteDraft,
  type OverwriteDraftMap,
  type OverwriteDraftSource,
  type OverwriteKeySource,
  type OverwriteState,
  type OverwriteTargetKind,
  type ParsedOverwriteKey,
} from "./permissions/channelOverwrites";
export {
  filterPermissionGroups,
  type PermissionGroupDef,
} from "./permissions/permissionEditor";
export * from "./markdown";
export { maskEmail } from "./account/maskEmail";
export {
  discordOAuthNativeReturnUrl,
  isNativeDiscordOAuthClient,
  type DiscordOAuthExchangeResult,
} from "./discordAuth";
export { ObservableOrderedSet } from "./collections/ObservableOrderedSet";
export { JSONReplacer, normalizeJSON } from "./json/normalize";
export {
  isAtMobileSpacesHub,
  isResumeRoutePath,
  modeKeyToAppMode,
  modeRouteTargetToPath,
  prepareDmsModeNavigation,
  prepareEmptySpacesNavigation,
  prepareFeedModeNavigation,
  prepareSpaceHubNavigation,
  preferredChannelForSpace,
  resolveActiveModeKey,
  resolveModeRouteTarget,
  resolveResumePath,
  shouldClearPendingMode,
  shouldIgnoreSpacesHubTap,
  type ModeRouteTarget,
} from "./navigation/mode";
export {
  appearanceExtendedSettingsFields,
  connectionErrorMessage,
  CONNECTIONS_HEALTH_QUERY_KEY,
  FALLBACK_CONNECTION_PROVIDERS,
  messagesExtendedSettingsFields,
  messageDisplayLabelKey,
  privacyExtendedSettingsFields,
  privacyLabelKey,
  timestampFormatLabelKey,
  uiDensityLabelKey,
  USER_CONNECTIONS_QUERY_KEY,
  type AppearanceExtendedSettingsField,
  type AppearanceExtendedSettingsPatch,
  type ConnectionProvider,
  type ConnectionsHealthDto,
  type MessagesExtendedSettingsField,
  type MessagesExtendedSettingsPatch,
  type PrivacyExtendedSettingsField,
  type PrivacyExtendedSettingsPatch,
  type ProviderConnectionDto,
  type UserConnectionsDto,
} from "./settings";
export {
  SessionsError,
  fetchMeSessions,
  revokeMeSession,
  revokeOtherMeSessions,
  toSessionsError,
  ME_SESSIONS_QUERY_KEY,
  type APIMeSession,
  type RevokeOtherSessionsResult,
  type SessionRevokeResult,
  type SessionsRestHost,
} from "./sessions";
export {
  getMessageAuthorColor,
  type MessageAuthorColorInput,
} from "./utils/messageAuthorColor";
export {
  AccountSettingsSyncEngine,
  buildAccountSettingsPatch,
  computeSettingsHash,
  extendedSettingEquals,
  favoriteEmojiKey,
  normalizeFavoriteEmojiKey,
  isFavoriteEmoji,
  isFavoriteGif,
  mergeRemoteExtendedSettings,
  mergeRemoteSettings,
  moveSpaceOrder,
  resetSpaceOrder,
  toggleFavoriteEmoji,
  toggleFavoriteGif,
  type AccountSettingsPatch,
  type AccountSettingsPayloadSource,
  type AccountSettingsSyncActions,
  type AccountSettingsSyncHost,
} from "./stores/accountSettings";
export * from "./utils/lyrics";
export * from "./utils/reminders";
export * from "./stores/inbox";
