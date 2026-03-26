/**
 * API base URL.
 * - Local dev: Vite proxy forwards /api and /uploads to Express on :5001.
 * - Deployed site: same-origin `/api`.
 * Everything goes through a single port.
 */
function getApiBase() {
    return "/api";
}

export function getApiOrigin() {
    return "";
}

/** JSON API base (…/api). */
export const API = getApiBase();

/**
 * Brochure URLs may be stored as /uploads/…, full http(s) URLs, or legacy wrong-port localhost.
 * Static PDFs under /brochures stay on the Vite/site origin.
 */
export function resolveBrochureUrl(url) {
    if (!url || typeof url !== "string") return url;
    const u = url.trim();
    if (u.startsWith("/brochures/")) {
        return `${window.location.origin}${u}`;
    }
    if (u.startsWith("/uploads/")) {
        return `${getApiOrigin()}${u}`;
    }
    try {
        const parsed = new URL(u, window.location.origin);
        if (parsed.pathname.startsWith("/uploads/")) {
            return `${getApiOrigin()}${parsed.pathname}${parsed.search}`;
        }
        if (parsed.pathname.startsWith("/brochures/")) {
            return `${window.location.origin}${parsed.pathname}${parsed.search}`;
        }
        return u;
    } catch {
        return u;
    }
}
