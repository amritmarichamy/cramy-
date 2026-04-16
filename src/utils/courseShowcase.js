import T from "../theme/theme";

/** Stable pseudo-rating for UX (when real reviews are not stored per course). */
export function getShowcaseRating(course) {
    const id = Number(course.id) || 0;
    const base = 4.35 + ((id * 17) % 65) / 100;
    const rating = Math.min(4.95, Math.round(base * 10) / 10);
    const enrolled = typeof course.enrolled === "number" ? course.enrolled : 100;
    const reviews = Math.min(99999, enrolled * (18 + (id % 35)) + 800 + (id % 900));
    return { rating, reviewCount: reviews };
}

export function getCategoryGradient(category) {
    const c = T.categoryColors[category] || T.primary;
    const secondary =
        category === "AI & ML" || category === "Business" || category === "Science"
            ? "#EC4899"
            : category === "Security" || category === "Data"
                ? "#6366F1"
                : category === "Design" || category === "Marketing"
                    ? "#F97316"
                    : "#14B8A6";
    return `linear-gradient(145deg, ${c} 0%, ${secondary} 100%)`;
}

export function titleForShowcaseHeader(name, maxLen = 52) {
    if (!name) return "PROFESSIONAL PROGRAM";
    const u = name.trim().toUpperCase();
    if (u.length <= maxLen) return u;
    return `${u.slice(0, maxLen).trim()}…`;
}

export function truncateTitle(name, maxLen = 42) {
    if (!name) return "";
    if (name.length <= maxLen) return name;
    return `${name.slice(0, maxLen).trim()}…`;
}
