// List versions newest-first; the first entry is treated as "latest".
export const DOCS_VERSIONS = [
  'v2.1.0',
  'v2.0.1',
  'v2.0.0',
  'v1.29.0',
  'v1.28.0',
  'v1.27.1',
  'v1.27.0',
  'v1.26.1',
  'v1.26.0',
  'v1.25.0',
  'v1.24.0',
  'v1.23.0',
  'v1.22.0',
  'v1.21.1',
  'v1.21.0',
  'v1.20.0',
  'v1.19.0',
  'v1.18.2',
  'v1.18.1',
  'v1.18.0',
  'v1.17.2',
  'v1.17.1',
  'v1.17.0',
  'v1.16.0',
  'v1.15.0',
  'v1.14.1',
  'v1.14.0',
  'v1.13.3',
  'v1.13.2',
  'v1.13.1',
  'v1.13.0',
  'v1.12.0',
  'v1.11.2',
  'v1.11.1',
  'v1.11.0',
  'v1.10.0',
  'v1.9.3',
  'v1.9.2',
  'v1.9.1',
  'v1.9.0',
  'v1.8.0',
  'v1.7.0',
  'v1.6.0',
  'v1.5.0',
  'v1.4.1',
  'v1.4.0',
  'v1.3.0',
  'v1.2.0',
  'v1.1.0',
  'v1.0.1',
  'v1.0.0'
] as const;
export type DocsVersion = (typeof DOCS_VERSIONS)[number];
export const LATEST_VERSION: DocsVersion = DOCS_VERSIONS[0]!;

/**
 * Returns the versions that should be checked as fallbacks for `version`,
 * ordered from the requested version down to the oldest.
 */
export function getFallbackChain(version: string): string[] {
  const idx = (DOCS_VERSIONS as readonly string[]).indexOf(version);
  if (idx === -1) return [...DOCS_VERSIONS];
  return (DOCS_VERSIONS as readonly string[]).slice(idx);
}

export function useDocsVersion() {
  const route = useRoute();

  const currentVersion = computed<DocsVersion>(() => {
    const segments = route.path.split('/').filter(Boolean);
    const v = segments[1];
    return (DOCS_VERSIONS as readonly string[]).includes(v ?? '')
      ? (v as DocsVersion)
      : LATEST_VERSION;
  });

  function versionedPath(slug: string, version?: string): string {
    const v = version ?? currentVersion.value;
    return `/docs/${v}/${slug}`;
  }

  return {
    currentVersion,
    versions: DOCS_VERSIONS,
    latestVersion: LATEST_VERSION,
    versionedPath
  };
}
