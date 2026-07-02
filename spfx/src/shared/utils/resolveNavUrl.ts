/**
 * Resolves a nav item URL against the current web (FR-CHR-9): supports a full
 * URL (https://...), a tenant-root-relative path (/sites/...), and a
 * web-relative path (library, /library) without producing a double-slash or
 * missing-slash 404 from naive string concatenation.
 */
export function resolveNavUrl(url: string, webAbsoluteUrl: string): string {
  if (/^https?:\/\//i.test(url)) return url;

  if (url.startsWith('/')) {
    try {
      const origin = new URL(webAbsoluteUrl).origin;
      return `${origin}${url}`;
    } catch {
      return url;
    }
  }

  const base = webAbsoluteUrl.endsWith('/') ? webAbsoluteUrl : `${webAbsoluteUrl}/`;
  return `${base}${url.replace(/^\//, '')}`;
}
