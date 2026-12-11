import type {
  APISpaceMember,
  APISpaceMemberProfile,
  APIUserProfile,
} from "@mutualzz/types";

export type SpaceProfileMemberFields = Pick<
  APISpaceMember,
  "banner" | "bio" | "pronouns"
>;

type SpaceProfileOverrides = Omit<
  APISpaceMemberProfile,
  "spaceId" | "userId" | "updatedAt"
>;

export const hasSpaceBackgroundOverride = (
  spaceProfile: Pick<
    SpaceProfileOverrides,
    "backgroundColor" | "backgroundImage"
  >,
) => !!spaceProfile.backgroundColor || !!spaceProfile.backgroundImage;

export const hasSpaceProfileOverrides = (
  spaceProfile: SpaceProfileOverrides | null | undefined,
  memberFields?: SpaceProfileMemberFields | null,
) =>
  !!memberFields?.banner ||
  !!memberFields?.bio ||
  !!memberFields?.pronouns ||
  (!!spaceProfile &&
    (hasSpaceBackgroundOverride(spaceProfile) ||
      spaceProfile.pageFontFamily != null ||
      spaceProfile.theme != null ||
      spaceProfile.displayNameStyle != null ||
      spaceProfile.typingEmojis != null ||
      spaceProfile.typingText != null ||
      spaceProfile.badgeSettings != null ||
      spaceProfile.profileMusic != null ||
      spaceProfile.blocks != null ||
      spaceProfile.mobileBlocks != null));

export const mergeSpaceProfile = (
  mainProfile: APIUserProfile,
  spaceProfile: SpaceProfileOverrides | null | undefined,
  memberFields?: SpaceProfileMemberFields | null,
): APIUserProfile => {
  const useSpaceBackground =
    !!spaceProfile && hasSpaceBackgroundOverride(spaceProfile);

  return {
    userId: mainProfile.userId,
    configured:
      mainProfile.configured ||
      hasSpaceProfileOverrides(spaceProfile, memberFields),
    backgroundColor: useSpaceBackground
      ? (spaceProfile.backgroundColor ?? null)
      : mainProfile.backgroundColor,
    backgroundImage: useSpaceBackground
      ? (spaceProfile.backgroundImage ?? null)
      : mainProfile.backgroundImage,
    backgroundImageFit: useSpaceBackground
      ? (spaceProfile.backgroundImageFit ?? null)
      : mainProfile.backgroundImageFit,
    banner: memberFields?.banner ?? mainProfile.banner,
    bio: memberFields?.bio ?? mainProfile.bio,
    pronouns: memberFields?.pronouns ?? mainProfile.pronouns,
    pageFontFamily: spaceProfile?.pageFontFamily ?? mainProfile.pageFontFamily,
    theme: spaceProfile?.theme ?? mainProfile.theme,
    displayNameStyle:
      spaceProfile?.displayNameStyle ?? mainProfile.displayNameStyle,
    typingEmojis: spaceProfile?.typingEmojis ?? mainProfile.typingEmojis,
    typingEmojiAnimation: spaceProfile?.typingEmojis
      ? (spaceProfile.typingEmojiAnimation ?? null)
      : mainProfile.typingEmojiAnimation,
    typingText: spaceProfile?.typingText ?? mainProfile.typingText,
    badgeSettings: spaceProfile?.badgeSettings ?? mainProfile.badgeSettings,
    profileMusic: spaceProfile?.profileMusic ?? mainProfile.profileMusic,
    blocks: spaceProfile?.blocks ?? mainProfile.blocks,
    mobileBlocks: spaceProfile?.mobileBlocks ?? mainProfile.mobileBlocks,
    updatedAt: mainProfile.updatedAt,
  };
};
