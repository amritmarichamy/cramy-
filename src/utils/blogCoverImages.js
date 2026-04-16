/**
 * Ordered cover URLs for a blog post (primary + fallbacks for CDNs / network issues).
 */
export function getBlogCoverImageUrls(post) {
    if (!post) return [];
    const primary = typeof post.coverImage === "string" ? post.coverImage.trim() : "";
    const rest = Array.isArray(post.coverImageFallbacks) ? post.coverImageFallbacks : [];
    const cleaned = [primary, ...rest].map((u) => (typeof u === "string" ? u.trim() : "")).filter(Boolean);
    return [...new Set(cleaned)];
}
