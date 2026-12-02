import type {
  AppStatus,
  EcosystemAppConfig,
  SocialLinkConfig,
} from '../config/ecosystem';

export interface ResolvedEcosystemApp extends EcosystemAppConfig {
  resolvedUrl: string | null;
  effectiveStatus: AppStatus;
}

export interface ResolvedSocialLink extends SocialLinkConfig {
  resolvedUrl: string;
}

/**
 * Checks whether a configured URL string is blank or an unreplaced template placeholder.
 */
export function isPlaceholderOrEmptyUrl(rawUrl: string | undefined | null): boolean {
  if (!rawUrl) return true;
  const trimmed = rawUrl.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) return true;
  return false;
}

/**
 * Validates and normalizes an external URL (http/https only).
 */
export function normalizeExternalUrl(rawUrl: string | undefined | null): string | null {
  if (isPlaceholderOrEmptyUrl(rawUrl)) return null;
  const trimmed = rawUrl!.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Resolves an ecosystem app entry into a display-ready status and safe URL.
 */
export function resolveAppEntry(app: EcosystemAppConfig): ResolvedEcosystemApp {
  const primaryUrl = normalizeExternalUrl(app.url);
  const fallbackUrl = normalizeExternalUrl(app.fallbackUrl);
  const resolvedUrl = primaryUrl ?? fallbackUrl;

  const effectiveStatus: AppStatus =
    app.status === 'coming_soon' || !resolvedUrl ? 'coming_soon' : 'live';

  return {
    ...app,
    resolvedUrl,
    effectiveStatus,
  };
}

/**
 * Filters out empty or placeholder social/contact links so unconfigured links stay hidden.
 */
export function resolveActiveSocialLinks(
  links: readonly SocialLinkConfig[]
): ResolvedSocialLink[] {
  const active: ResolvedSocialLink[] = [];
  for (const item of links) {
    const valid = normalizeExternalUrl(item.url);
    if (valid) {
      active.push({
        ...item,
        resolvedUrl: valid,
      });
    }
  }
  return active;
}

/**
 * Pure detector for Apple iOS / iPadOS user agents (including iPadOS desktop-mode UA).
 */
export function detectAppleMobileDevice(
  userAgent: string,
  platform = '',
  maxTouchPoints = 0
): boolean {
  if (/iPad|iPhone|iPod/i.test(userAgent)) {
    return true;
  }
  return platform === 'MacIntel' && maxTouchPoints > 1;
}
