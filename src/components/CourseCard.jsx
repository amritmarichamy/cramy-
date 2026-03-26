import T from "../theme/theme";
import Btn from "./Btn";
import Tag from "./Tag";

export default function CourseCard({ course, onEnroll, enrolled, onView }) {
    const brandColor = T.categoryColors[course.category] || T.primary;
    const levelColor = { Beginner: T.success, Intermediate: T.warning, Advanced: T.danger }[course.level] || T.primary;

    return (
        <div
            className="glass-card-premium"
            style={{
                background: T.card, border: `1px solid ${T.cardBorder}`,
                borderTop: `5px solid ${brandColor}`,
                borderRadius: 24, overflow: "hidden", transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                cursor: "default", display: "flex", flexDirection: "column",
                position: "relative"
            }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.borderColor = `${brandColor}66`;
                e.currentTarget.style.boxShadow = `0 40px 80px -20px rgba(15, 23, 42, 0.15), 0 0 30px ${brandColor}15`;
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.borderColor = T.cardBorder;
                e.currentTarget.style.boxShadow = "";
            }}
        >
            {/* Course Image Banner */}
            <div className="img-hover-zoom" style={{ position: "relative", width: "100%", height: 160, overflow: "hidden", flexShrink: 0 }}>
                <img
                    src={course.image}
                    alt={`${course.name} - Online Course by Cramy`}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    onError={e => { e.target.style.display = "none"; e.target.parentNode.style.background = `${T.primary}18`; }}
                />
                {/* Dark gradient overlay */}
                <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to top, rgba(6,13,10,0.85) 0%, rgba(6,13,10,0.2) 60%, transparent 100%)",
                }} />
                {/* Level badge top-right */}
                <div style={{ position: "absolute", top: 10, right: 10 }}>
                    <Tag color={levelColor}>{course.level}</Tag>
                </div>
                {/* Brand Logo top-left */}
                <div style={{
                    position: "absolute", top: 10, left: 10,
                    padding: "4px 8px", borderRadius: 8,
                    background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(4px)",
                    border: `1px solid ${T.cardBorder}`, display: "flex", alignItems: "center"
                }}>
                    <img src="/assets/logo.png" alt="Cramy Logo" style={{ height: 14 }} />
                </div>
                {/* Icon bottom-left */}
                <div style={{
                    position: "absolute", bottom: 10, left: 12,
                    width: 40, height: 40, borderRadius: 10,
                    background: `${T.primary}25`, backdropFilter: "blur(4px)",
                    border: `1px solid ${T.primary}40`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: T.primary
                }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                </div>
            </div>

            {/* Card Body */}
            <div style={{ padding: "14px 16px 16px", display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <h3 style={{ fontWeight: 700, fontSize: 16, color: T.text, lineHeight: 1.25, flex: 1 }}>
                        {course.name}
                    </h3>
                    <div className="font-heading" style={{
                        fontSize: 16, fontWeight: 800, color: T.primary,
                        marginLeft: 12, whiteSpace: "nowrap",
                    }}>
                        ₹{course.price.toLocaleString()}
                    </div>
                </div>
                <div style={{ color: T.muted, fontSize: 12, marginBottom: 14, display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        {course.duration}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                        {course.enrolled} enrolled
                    </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "auto", paddingTop: 12, borderTop: `1px solid ${T.cardBorder}` }}>
                    <Btn
                        size="sm"
                        variant="outline"
                        style={{ flex: 1, minWidth: 100 }}
                        onClick={(e) => { e.stopPropagation(); onView && onView(course); }}
                    >
                        View Course
                    </Btn>
                    {onEnroll && (
                        enrolled
                            ? <Tag color={T.primary} style={{ flex: 1, textAlign: "center", justifyContent: "center" }}>Enrolled</Tag>
                            : <Btn size="sm" style={{ flex: 1, minWidth: 100 }} onClick={() => onEnroll(course.id)}>Enroll Now</Btn>
                    )}
                </div>
            </div>
        </div>
    );
}
