/**
 * Job-market style index bars for course pages (relative scale20–100).
 * Uses per-course data when present; otherwise deterministic defaults from id/category.
 */
export function getJobOutlookBars(course) {
    if (course?.jobOutlook?.length) {
        return course.jobOutlook.map((x) => ({
            label: String(x.label || ""),
            value: Math.min(100, Math.max(5, Number(x.value) || 0)),
        }));
    }
    const id = Number(course?.id) || 0;
    const bump = (id * 13) % 23;
    const name = String(course?.name || course?.category || "");
    const hiring = 52 + (name.length % 28) + (bump % 15);
    const growth = 45 + ((id * 7) % 30);
    const stability = 58 + ((id * 3) % 22);
    return [
        { label: "Hiring demand index", value: Math.min(100, hiring) },
        { label: "Salary growth signal (YoY)", value: Math.min(100, growth) },
        { label: "Role stability index", value: Math.min(100, stability) },
        { label: "Skills-to-job match", value: Math.min(100, 50 + (bump % 35)) },
    ];
}
