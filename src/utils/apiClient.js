import { API } from "../config/api";

const DIRECT_DEV_ORIGIN = "http://127.0.0.1:5001";

function isHtmlResponse(res) {
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    return ct.includes("text/html");
}

/**
 * Fetch a path under the JSON API (e.g. "tickets", "notifications/a@b.com").
 * In dev, if the Vite proxy returns HTML (SPA) or 502/503, retry Express directly on :5001.
 */
export async function apiRequest(pathTail, init) {
    const tail = String(pathTail ?? "").replace(/^\//, "");
    const url = `${API}/${tail}`;
    const directUrl = API.startsWith("/") ? `${DIRECT_DEV_ORIGIN}${url}` : null;

    let res;
    try {
        res = await fetch(url, init);
    } catch {
        if (import.meta.env.DEV && directUrl) {
            res = await fetch(directUrl, init);
        } else {
            throw new Error("Failed to fetch");
        }
        return res;
    }

    if (import.meta.env.DEV && directUrl) {
        const badProxy =
            res.status === 502 ||
            res.status === 503 ||
            isHtmlResponse(res);
        if (badProxy) {
            try {
                res = await fetch(directUrl, init);
            } catch {
                /* keep first response; readApiJson will explain */
            }
        }
    }

    return res;
}

/**
 * Read JSON from a Response. Avoids "Unexpected token '<'" when the body is HTML.
 */
export async function readApiJson(res) {
    const text = await res.text();
    const trimmed = text.trimStart();
    if (
        trimmed.startsWith("<!DOCTYPE") ||
        trimmed.startsWith("<!doctype") ||
        trimmed.startsWith("<html") ||
        trimmed.startsWith("<HTML")
    ) {
        throw new Error(
            "The API returned a web page instead of data. An old server may still be on port 5001. " +
                "Close all backend terminals (or run run_project.bat), then run: npm run server — and refresh."
        );
    }
    let data = {};
    if (text) {
        try {
            data = JSON.parse(text);
        } catch (e) {
            throw new Error(
                res.ok
                    ? "Invalid response from API."
                    : `Request failed (${res.status}).`
            );
        }
    }
    return { ok: res.ok, status: res.status, data };
}
