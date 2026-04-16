/** Base URL for canonical and social meta (override with VITE_SITE_URL in production). */
export const SITE_ORIGIN =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL?.replace(/\/$/, "")) ||
    "https://cramy.in";

function setMetaName(name, content) {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
}

function setMetaProperty(property, content) {
    let el = document.querySelector(`meta[property="${property}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
}

/**
 * Updates document title, description, canonical, and Open Graph tags for SPA navigation.
 */
export function applyPageSEO({ title, description, path = "/", image }) {
    const fullTitle = /Cramy/i.test(title) ? title : `${title} | Cramy`;
    document.title = fullTitle;

    setMetaName("description", description);

    const pathClean = path.startsWith("/") ? path : `/${path}`;
    const canonical = `${SITE_ORIGIN}${pathClean === "" ? "/" : pathClean}`;

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);

    setMetaProperty("og:title", fullTitle);
    setMetaProperty("og:description", description);
    setMetaProperty("og:url", canonical);

    setMetaProperty("twitter:title", fullTitle);
    setMetaProperty("twitter:description", description);

    const shareImage =
        image && typeof image === "string" && image.startsWith("http")
            ? image
            : `${SITE_ORIGIN}/assets/logo.png`;
    setMetaProperty("og:image", shareImage);
    setMetaProperty("twitter:image", shareImage);
    setMetaProperty("twitter:card", "summary_large_image");
}
