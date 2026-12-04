import {ECOSYSTEM_CONFIG} from '../config/ecosystem';
import {detectAppleMobileDevice} from './ecosystem';

export type ClientPlatform = 'android' | 'ios' | 'desktop';

export interface GitHubReleaseAsset {
  name: string;
  browser_download_url: string;
  size?: number;
}

export interface GitHubReleaseRecord {
  tag_name: string;
  name?: string | null;
  html_url?: string;
  prerelease?: boolean;
  draft?: boolean;
  assets?: GitHubReleaseAsset[];
}

export interface ResolvedAppRelease {
  version: string | null;
  apkUrl: string | null;
  releaseUrl: string;
}

/**
 * Normalizes a release tag or title into a clean MIVRA version badge (e.g. "V1.2").
 */
export function formatReleaseVersion(rawTagOrName: string | undefined | null): string | null {
  if (!rawTagOrName) return null;
  const match = rawTagOrName.match(/v?\s*(\d+(?:\.\d+)+)/i);
  if (!match) return null;
  return `V${match[1]}`;
}

/**
 * Matches a GitHub Release entry and its APK asset for a given app using keywords
 * (e.g. "miqyas"), falling back cleanly to the official MIVRA releases page.
 */
export function findMatchingAppRelease(
  releases: readonly GitHubReleaseRecord[],
  keywords: readonly string[],
  fallbackPageUrl: string = ECOSYSTEM_CONFIG.releases.fallbackPageUrl
): ResolvedAppRelease {
  const normalizedKeywords = keywords
    .map((kw) => kw.trim().toLowerCase())
    .filter(Boolean);

  if (normalizedKeywords.length === 0 || !Array.isArray(releases)) {
    return {version: null, apkUrl: null, releaseUrl: fallbackPageUrl};
  }

  for (const release of releases) {
    if (release.draft) continue;
    const tag = (release.tag_name ?? '').toLowerCase();
    const title = (release.name ?? '').toLowerCase();
    const assets: readonly GitHubReleaseAsset[] = Array.isArray(release.assets)
      ? release.assets
      : [];

    const matchingApkAsset = assets.find((asset) => {
      const assetName = (asset.name ?? '').toLowerCase();
      return (
        assetName.endsWith('.apk') &&
        (normalizedKeywords.some((kw) => assetName.includes(kw)) ||
          normalizedKeywords.some((kw) => tag.includes(kw) || title.includes(kw)))
      );
    });

    const releaseMatches =
      Boolean(matchingApkAsset) ||
      normalizedKeywords.some((kw) => tag.includes(kw) || title.includes(kw));

    if (releaseMatches) {
      const version =
        formatReleaseVersion(release.tag_name) ??
        formatReleaseVersion(release.name);
      return {
        version,
        apkUrl: matchingApkAsset?.browser_download_url ?? null,
        releaseUrl: release.html_url || fallbackPageUrl,
      };
    }
  }

  return {
    version: null,
    apkUrl: null,
    releaseUrl: fallbackPageUrl,
  };
}

/**
 * Pure OS detector for smart OS-aware download instructions:
 * Android / HarmonyOS -> 'android'
 * iOS / iPadOS -> 'ios'
 * Desktop -> 'desktop'
 */
export function detectClientPlatform(
  userAgent: string,
  platform = '',
  maxTouchPoints = 0
): ClientPlatform {
  if (detectAppleMobileDevice(userAgent, platform, maxTouchPoints)) {
    return 'ios';
  }
  if (/Android|HarmonyOS|OpenHarmony|HMSCore/i.test(userAgent)) {
    return 'android';
  }
  return 'desktop';
}

let cachedReleasesPromise: Promise<GitHubReleaseRecord[]> | null = null;

/**
 * Fetches MIVRA GitHub releases once per session with graceful offline/error fallback.
 */
export async function fetchMivraReleases(
  apiUrl: string = ECOSYSTEM_CONFIG.releases.apiUrl
): Promise<GitHubReleaseRecord[]> {
  if (cachedReleasesPromise) {
    return cachedReleasesPromise;
  }

  cachedReleasesPromise = (async () => {
    try {
      const controller =
        typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId =
        controller !== null
          ? setTimeout(() => controller.abort(), 5000)
          : null;

      const response = await fetch(apiUrl, {
        headers: {Accept: 'application/vnd.github+json'},
        signal: controller?.signal,
      });

      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }

      if (!response.ok) {
        return [];
      }

      const data = await response.json();
      return Array.isArray(data) ? (data as GitHubReleaseRecord[]) : [];
    } catch {
      return [];
    }
  })();

  return cachedReleasesPromise;
}
