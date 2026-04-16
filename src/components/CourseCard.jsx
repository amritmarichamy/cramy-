import T from "../theme/theme";
import Btn from "./Btn";
import Tag from "./Tag";
import ResilientImg from "./ResilientImg";
import { getCourseImageUrls } from "../utils/courseImageUrls";
import { formatCourseSegregation } from "../utils/courseSegregation";

function excerpt(text, max = 118) {
    if (!text || typeof text !== "string") return null;
    const t = text.trim().replace(/\s+/g, " ");
    if (t.length <= max) return t;
    return `${t.slice(0, max).trim()}…`;
}

export default function CourseCard({ course, onEnroll, enrolled, onView }) {
    const brandColor = T.categoryColors[course.category] || T.primary;

    const imageUrls = getCourseImageUrls(course);
    const title = course.name || "Professional program";
    const seoAlt = `${title} — online certification and training course by Cramy`;
    const blurb = excerpt(course.desc);
    const duration = course.duration || "Flexible schedule";
    const enrolledLabel = typeof course.enrolled === "number" ? `${course.enrolled.toLocaleString("en-IN")} enrolled` : "Open enrollment";

    const openDetails = () => onView && onView(course);

    const segregation = formatCourseSegregation(course);

    return (
        <article
            className="course-card-catalog course-card-content-first"
            role="button"
            tabIndex={0}
            aria-label={`${title} — view course details`}
            onClick={openDetails}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openDetails();
                }
            }}
            style={{
                "--course-accent": brandColor,
                cursor: "pointer",
            }}
        >
            <div
                className="course-card-catalog__media course-card-content-first__media"
                style={{
                    background: `linear-gradient(160deg, ${brandColor}22 0%, ${T.surface} 55%, #fff 100%)`,
                }}
            >
                {imageUrls.length ? (
                    <ResilientImg
                        urls={imageUrls}
                        alt={seoAlt}
                        loading="lazy"
                        className="course-card-content-first__img"
                        style={{ pointerEvents: "none" }}
                    />
                ) : null}
            </div>

            <div className="course-card-catalog__body course-card-content-first__body">
                <p className="course-card-catalog__path" title={segregation}>
                    {segregation}
                </p>

                <div className="course-card-catalog__chips" aria-label="Course badges">
                    <span className="course-card-catalog__chip course-card-catalog__chip--muted">Certificate</span>
                    {course.offerPromo?.code && (
                        <span className="course-card-catalog__chip course-card-catalog__chip--offer">
                            Save with {course.offerPromo.code}
                        </span>
                    )}
                </div>

                <h2 className="course-card-catalog__title">{title}</h2>

                {blurb && (
                    <p className="course-card-catalog__desc">{blurb}</p>
                )}

                <div className="course-card-catalog__meta">
                    <span className="course-card-catalog__metaItem">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                        {duration}
                    </span>
                    <span className="course-card-catalog__metaItem">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        {enrolledLabel}
                    </span>
                </div>

                {onEnroll && (
                    <div className="course-card-catalog__actions">
                        {enrolled ? (
                            <Tag color={T.primary}>Enrolled</Tag>
                        ) : (
                            <Btn
                                size="sm"
                                variant="outline"
                                outlineAccentColor={brandColor}
                                className="course-card-catalog__cta"
                                style={{
                                    flex: 1,
                                    minWidth: 108,
                                    width: "100%",
                                    borderColor: `${brandColor}50`,
                                    color: brandColor,
                                    fontWeight: 700,
                                }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onEnroll(course.id);
                                }}
                            >
                                View details &amp; enroll
                            </Btn>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}
