/**
 * API base URL.
 * - Production: same-origin `/api`.
 * - Dev on localhost/127.0.0.1: Express on :5001 directly (avoids Vite proxy returning index.html for /api).
 * - LAN dev (e.g. 192.168.x.x): `/api` + Vite proxy, or set VITE_API_BASE to your machine’s IP.
 * - Override: VITE_API_BASE=http://host:5001
 */
function getApiBase() {
    const raw = import.meta.env.VITE_API_BASE;
    if (typeof raw === "string" && raw.trim()) {
        const b = raw.trim().replace(/\/$/, "");
        return b.endsWith("/api") ? b : `${b}/api`;
    }
    if (typeof window !== "undefined") {
        const h = String(window.location.hostname || "").toLowerCase();
        if (h === "localhost" || h === "127.0.0.1" || h === "::1") {
            return "http://127.0.0.1:5001/api";
        }
    }
    return "/api";
}

/** JSON API base (…/api). */
export const API = getApiBase();

export function getApiOrigin() {
    if (API.startsWith("http://") || API.startsWith("https://")) {
        try {
            return new URL(API).origin;
        } catch {
            return "";
        }
    }
    return "";
}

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
