import { withCourseImage, DEFAULT_COURSE_IMAGE } from "./ensureCourseImage";
import { unsplashImage, picsumCourseCover } from "./unsplashImage";

/** Verified alternates (same query style as catalog) — used if primary fails in the browser. */
const ALT_A = unsplashImage("photo-1517694712202-14dd9538aa97");
const ALT_B = unsplashImage("photo-1498050108023-c5249f4df085");
const ALT_C = unsplashImage("photo-1551288049-bebda4e38f71");

/**
 * Ordered unique URLs for course cards and hero imagery (primary + backups + safe default + picsum).
 */
export function getCourseImageUrls(course) {
    const withImg = withCourseImage(course);
    const primary = typeof withImg.image === "string" ? withImg.image.trim() : "";
    const extras = [ALT_A, ALT_B, ALT_C].filter((u) => u && u !== primary);
    const picsum = picsumCourseCover(course.id, 900, 600);
    return [...new Set([primary, ...extras, DEFAULT_COURSE_IMAGE, picsum].filter(Boolean))];
}
