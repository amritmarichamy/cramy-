const KEY = "cramy_courses_intent";

/** @param {{ category?: string, courseId?: number }} intent */
export function setCoursesNavIntent(intent) {
    try {
        sessionStorage.setItem(KEY, JSON.stringify(intent));
    } catch (_) {
        /* ignore */
    }
}

export function readAndClearCoursesNavIntent() {
    try {
        const raw = sessionStorage.getItem(KEY);
        if (!raw) return null;
        sessionStorage.removeItem(KEY);
        return JSON.parse(raw);
    } catch (_) {
        return null;
    }
}
