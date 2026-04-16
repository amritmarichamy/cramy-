/** Left-column buckets for Programs mega menu (maps to `course.category` values). */
export const PROGRAM_BUCKETS = [
    { id: "tech", label: "Tech & Data", categories: ["AI & ML", "Data", "Web", "Programming", "Cloud", "Security"] },
    { id: "business", label: "Business & Growth", categories: ["Business", "Marketing"] },
    { id: "design", label: "Design & Creative", categories: ["Design"] },
    { id: "engineering", label: "Engineering & Hardware", categories: ["Engineering", "Hardware"] },
    { id: "science", label: "Science & People", categories: ["Science", "Social"] },
    { id: "skills", label: "Career Skills", categories: ["Soft Skills"] },
];

/** Featured “Pro Pack” bundles — first course id is primary CTA. */
export const PRO_PACKS = [
    {
        id: "ai-track",
        title: "AI & Data Career Pack",
        subtitle: "AI → ML → Data Science",
        courseIds: [1, 14, 5],
    },
    {
        id: "web-track",
        title: "Full-Stack Pro Pack",
        subtitle: "Web → Full Stack → Cloud",
        courseIds: [21, 9, 3],
    },
    {
        id: "security-track",
        title: "Security Engineer Pack",
        subtitle: "Cyber Security deep dive",
        courseIds: [4],
    },
];

export function coursesForProgramBucket(bucketId, courses) {
    const bucket = PROGRAM_BUCKETS.find((b) => b.id === bucketId);
    if (!bucket || !Array.isArray(courses)) return [];
    const set = new Set(bucket.categories);
    return courses.filter((c) => set.has(c.category)).sort((a, b) => a.name.localeCompare(b.name));
}

export function advancedCourses(courses) {
    if (!Array.isArray(courses)) return [];
    const featured = courses.filter((c) => c.featured === true);
    const list = featured.length ? featured : courses.filter((c) => c.level === "Advanced");
    return list.sort((a, b) => a.name.localeCompare(b.name));
}
