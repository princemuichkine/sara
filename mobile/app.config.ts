import type { ConfigContext, ExpoConfig } from "expo/config";

/**
 * Same shape as Nomad: app.json holds the store metadata, this file applies
 * the account and bundle id for a cloud build. EAS reads both.
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  const owner = process.env.EXPO_OWNER?.trim() || config.owner || "lomiafrica";
  const bundleIdentifier = process.env.IOS_BUNDLE_ID?.trim() || config.ios?.bundleIdentifier || "mr.sara.app";
  const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim() || "https://sara.mr";
  const teamId = process.env.APPLE_TEAM_ID?.trim();

  return {
    ...config,
    name: "Sara",
    slug: config.slug ?? "sara",
    owner,
    ios: {
      ...config.ios,
      bundleIdentifier,
      ...(teamId ? { appleTeamId: teamId } : {}),
      infoPlist: {
        ...config.ios?.infoPlist,
        CFBundleDisplayName: "Sara",
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      ...config.android,
      package: bundleIdentifier,
    },
    extra: {
      ...config.extra,
      apiUrl,
    },
  };
};
