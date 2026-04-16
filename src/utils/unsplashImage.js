/** Stable Unsplash CDN params (avoids 404s from removed legacy crop presets). */
export function unsplashImage(photoSlug, width = 900) {
    const slug = String(photoSlug || "").replace(/^\//, "");
    const w = Math.min(1600, Math.max(320, Number(width) || 900));
    return `https://images.unsplash.com/${slug}?auto=format&w=${w}&q=85&fit=crop`;
}

/** Deterministic placeholder if every remote URL fails (always returns an image). */
export function picsumCourseCover(courseId, w = 900, h = 600) {
    const id = encodeURIComponent(String(courseId ?? "0"));
    return `https://picsum.photos/seed/cramy-course-${id}/${w}/${h}`;
}
