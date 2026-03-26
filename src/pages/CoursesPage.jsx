import { useState } from "react";
import T from "../theme/theme";
import Btn from "../components/Btn";
import Tag from "../components/Tag";
import CourseCard from "../components/CourseCard";
import CourseDetailModal from "../components/CourseDetailModal";
import useScrollReveal, { useStaggerReveal } from "../hooks/useScrollReveal";

export default function CoursesPage({ courses, user, setPage, enrolledIds = [], onEnroll, pendingRequests }) {
    const [search, setSearch] = useState("");
    const [cat, setCat] = useState("All");
    const [selectedCourse, setSelectedCourse] = useState(null);
    const headerRef = useScrollReveal({ threshold: 0.05 });
    const gridRef = useStaggerReveal({ staggerDelay: 100 });

    const categories = ["All", ...new Set(courses.map(c => c.category))];
    const filtered = courses.filter(c =>
        (cat === "All" || c.category === cat) &&
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="responsive-section" style={{ paddingTop: 90, maxWidth: 1200, margin: "0 auto" }}>
            {/* Header */}
            <header ref={headerRef} className="responsive-section reveal" style={{
                background: `radial-gradient(ellipse at 10% 0%, ${T.primary}0D, transparent 50%), 
                             radial-gradient(ellipse at 90% 0%, ${T.purple}0D, transparent 50%),
                             ${T.bg}`,
                textAlign: "center",
                borderBottom: `1px solid ${T.cardBorder}`,
            }}>
                <div style={{ maxWidth: 700, margin: "0 auto" }}>
                    <Tag>Our Curriculum</Tag>
                    <h1 className="page-hero__title" style={{
                        fontSize: "clamp(34px, 5vw, 48px)",
                        fontWeight: 700, margin: "18px 0 16px", color: T.text, lineHeight: 1.1,
                    }}>
                        Master In-Demand <span className="gradient-text">Skills</span>
                    </h1>
                    <p style={{ color: T.muted, fontSize: 16, maxWidth: 540, margin: "0 auto 12px" }}>
                        Choose from 22+ premium courses designed and delivered by industry leaders. From Artificial Intelligence to Web Development — find the perfect course to accelerate your career.
                    </p>
                    <p style={{ color: T.muted, fontSize: 13, maxWidth: 500, margin: "0 auto 32px", fontWeight: 600 }}>
                        ✓ Live mentorship &nbsp; ✓ Industry projects &nbsp; ✓ Placement support
                    </p>

                    {/* Categories UI */}
                    <div className="glass-card" style={{
                        display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10,
                        padding: "12px", borderRadius: 16,
                    }}>
                        {categories.map(c => {
                            const btnColor = T.categoryColors[c] || T.primary;
                            const isActive = cat === c;
                            return (
                                <button
                                    key={c}
                                    onClick={() => setCat(c)}
                                    style={{
                                        padding: "8px 18px", borderRadius: 10, fontSize: 13,
                                        fontWeight: 700, cursor: "pointer", transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                                        background: isActive ? btnColor : "transparent",
                                        color: isActive ? "#fff" : T.muted,
                                        border: `1px solid ${isActive ? "transparent" : T.cardBorder}`,
                                        boxShadow: isActive ? `0 8px 20px ${btnColor}35` : "none",
                                        transform: isActive ? "scale(1.05)" : "scale(1)",
                                    }}
                                    onMouseEnter={e => {
                                        if (!isActive) {
                                            e.target.style.borderColor = `${btnColor}60`;
                                            e.target.style.color = btnColor;
                                            e.target.style.transform = "scale(1.03)";
                                        }
                                    }}
                                    onMouseLeave={e => {
                                        if (!isActive) {
                                            e.target.style.borderColor = T.cardBorder;
                                            e.target.style.color = T.muted;
                                            e.target.style.transform = "scale(1)";
                                        }
                                    }}
                                >{c}</button>
                            );
                        })}
                    </div>
                </div>
            </header>

            {/* Filters */}
            <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center", marginTop: 40, position: "relative" }}>
                <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: T.muted, display: "flex" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>
                <input
                    placeholder="Search courses..."
                    value={search} onChange={e => setSearch(e.target.value)}
                    style={{
                        padding: "10px 16px 10px 42px", background: T.card, border: `1px solid ${T.cardBorder}`,
                        borderRadius: 10, color: T.text, fontSize: 14, width: 260, outline: "none",
                        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
                    }}
                    onFocus={e => { e.target.style.borderColor = T.primary; e.target.style.boxShadow = `0 0 20px ${T.primary}15`; e.target.style.width = "300px"; }}
                    onBlur={e => { e.target.style.borderColor = T.cardBorder; e.target.style.boxShadow = "none"; e.target.style.width = "260px"; }}
                />
                <span style={{ fontSize: 13, color: T.muted, fontWeight: 600 }}>
                    {filtered.length} course{filtered.length !== 1 ? "s" : ""} found
                </span>
            </div>

            <div ref={gridRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
                {filtered.map(c => (
                    <div key={c.id} className="reveal-item">
                        <CourseCard
                            course={c}
                            enrolled={enrolledIds?.includes(c.id)}
                            onEnroll={onEnroll}
                            onView={(course) => setSelectedCourse(course)}
                        />
                    </div>
                ))}
            </div>

            {selectedCourse && (
                <CourseDetailModal
                    course={selectedCourse}
                    onClose={() => setSelectedCourse(null)}
                    onEnroll={(id) => {
                        setSelectedCourse(null);
                        onEnroll(id);
                    }}
                    enrolled={enrolledIds?.includes(selectedCourse.id)}
                />
            )}

            {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: 60, color: T.muted }}>
                    <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </div>
                    <p>No courses found matching your criteria.</p>
                </div>
            )}

            {!user && (
                <div className="glass-card" style={{
                    marginTop: 48, textAlign: "center", padding: 48,
                    borderRadius: 24, position: "relative", overflow: "hidden",
                }}>
                    <div className="rainbow-line" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3 }} />
                    <h3 style={{ fontSize: 24, marginBottom: 10, fontWeight: 700 }}>Ready to Start Learning?</h3>
                    <p style={{ color: T.muted, marginBottom: 20, maxWidth: 400, margin: "0 auto 20px" }}>Sign in to enroll in courses, track your progress, and unlock your career potential.</p>
                    <Btn size="lg" onClick={() => setPage("login")} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        Sign In to Enroll
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </Btn>
                </div>
            )}
        </div>
    );
}
