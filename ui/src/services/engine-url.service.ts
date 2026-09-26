const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

export function getDefaultEngineBaseUrl(): string {
  if (typeof window === 'undefined') {
    return 'http://localhost:3000';
  }

  if (import.meta.env.DEV) {
    return `${window.location.protocol}//${window.location.hostname}:3000`;
  }

  return window.location.origin;
}

export function resolveEngineBaseUrl(configuredBaseUrl: string, fallbackBaseUrl: string): string {
  const configured = configuredBaseUrl.trim();
  if (!configured) {
    return fallbackBaseUrl;
  }

  try {
    const configuredHost = new URL(configured).hostname.toLowerCase();
    const fallbackHost = new URL(fallbackBaseUrl).hostname.toLowerCase();
    if (LOOPBACK_HOSTS.has(configuredHost) && !LOOPBACK_HOSTS.has(fallbackHost)) {
      return fallbackBaseUrl;
    }
  } catch {
    return configured;
  }

  return configured;
}
