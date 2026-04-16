/** Broad sector for catalog grouping (e.g. Business — Finance). */
export function getCourseSector(course) {
    if (course?.sector) return course.sector;
    const cat = course?.category || "";
    const tech = new Set(["AI & ML", "Data", "Web", "Programming", "Cloud", "Security", "Hardware", "Engineering", "Science"]);
    if (tech.has(cat)) return "Technology";
    if (cat === "Business" || cat === "Marketing") return "Business";
    if (cat === "Design") return "Design & Creative";
    if (cat === "Social" || cat === "Soft Skills") return "People & Careers";
    return "Professional Programs";
}

export function getCourseTrack(course) {
    if (course?.track) return course.track;
    return course?.category || "General";
}

export function formatCourseSegregation(course) {
    const s = getCourseSector(course);
    const t = getCourseTrack(course);
    return t && t !== s ? `${s} — ${t}` : s;
}
