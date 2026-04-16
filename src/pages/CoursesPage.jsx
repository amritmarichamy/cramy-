import { useState, useEffect } from "react";
import T from "../theme/theme";
import Btn from "../components/Btn";
import Tag from "../components/Tag";
import CourseCard from "../components/CourseCard";
import CourseDetailModal from "../components/CourseDetailModal";
import useScrollReveal, { useStaggerReveal } from "../hooks/useScrollReveal";
import { readAndClearCoursesNavIntent } from "../utils/coursesNavIntent";
import { getCourseSector } from "../utils/courseSegregation";

export default function CoursesPage({ courses, user, setPage, enrolledIds = [], onEnroll, pendingRequests }) {
    const [search, setSearch] = useState("");
    const [cat, setCat] = useState("All");
    const [sector, setSector] = useState("All");
    const [selectedCourse, setSelectedCourse] = useState(null);
    const headerRef = useScrollReveal({ threshold: 0.05 });
    const gridRef = useStaggerReveal({ staggerDelay: 100 });

    const categories = ["All", ...new Set(courses.map((c) => c.category))];
    const sectors = ["All", ...new Set(courses.map((c) => getCourseSector(c)).filter(Boolean))];

    useEffect(() => {
        if (!courses.length) return;
        const intent = readAndClearCoursesNavIntent();
        if (!intent) return;
        const catSet = new Set(courses.map((c) => c.category));
        if (intent.category && catSet.has(intent.category)) setCat(intent.category);
        if (intent.courseId != null) {
            const c = courses.find((x) => x.id === intent.courseId);
            if (c) setSelectedCourse(c);
        }
    }, [courses]);

    const filtered = courses.filter(
        (c) =>
            (cat === "All" || c.category === cat) &&
            (sector === "All" || getCourseSector(c) === sector) &&
            c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="courses-page responsive-section" style={{ paddingTop: 134, maxWidth: 1220, margin: "0 auto", paddingBottom: 72 }}>
            <header ref={headerRef} className="courses-page__hero reveal">
                <div className="courses-page__heroMesh" aria-hidden />
                <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
                    <Tag>Our Curriculum</Tag>
                    <h1
                        className="page-hero__title"
                        style={{
                            fontSize: "clamp(32px, 4.5vw, 46px)",
                            fontWeight: 800,
                            margin: "18px 0 14px",
                            color: T.text,
                            lineHeight: 1.12,
                            letterSpacing: "-0.03em",
                        }}
                    >
                        Courses built for <span className="gradient-text">real careers</span>
                    </h1>
                    <p style={{ color: T.muted, fontSize: 16, lineHeight: 1.65, maxWidth: 560, margin: "0 auto 10px" }}>
                        Mentor-led programs across AI, data, cloud, security, design, and more — with live projects and placement support.
                    </p>
                    <p
                        style={{
                            color: T.primary,
                            fontSize: 14,
                            fontWeight: 700,
                            margin: "0 auto 22px",
                            maxWidth: 560,
                            lineHeight: 1.5,
                        }}
                    >
                        Every course includes a certificate of completion.
                    </p>
                    <div className="courses-page__stats">
                        {[
                            { n: `${courses.length}+`, l: "Programs" },
                            { n: "100%", l: "Certificate" },
                            { n: "Live", l: "Sessions" },
                            { n: "Projects", l: "Portfolio-ready" },
                        ].map((s) => (
                            <div key={s.l} className="courses-page__stat">
                                <span className="courses-page__statNum">{s.n}</span>
                                <span className="courses-page__statLabel">{s.l}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="courses-page__categoryRail glass-card">
                    <span className="courses-page__categoryRailLabel">Sector</span>
                    <div className="courses-page__chips">
                        {sectors.map((s) => {
                            const isActive = sector === s;
                            return (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setSector(s)}
                                    className={`courses-page__chip${isActive ? " courses-page__chip--active" : ""}`}
                                    style={
                                        isActive
                                            ? {
                                                  background: T.secondary,
                                                  borderColor: "transparent",
                                                  color: "#fff",
                                                  boxShadow: `0 10px 28px ${T.secondary}40`,
                                              }
                                            : undefined
                                    }
                                >
                                    {s}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="courses-page__categoryRail glass-card" style={{ marginTop: 12 }}>
                    <span className="courses-page__categoryRailLabel">Category</span>
                    <div className="courses-page__chips">
                        {categories.map((c) => {
                            const btnColor = T.categoryColors[c] || T.primary;
                            const isActive = cat === c;
                            return (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setCat(c)}
                                    className={`courses-page__chip${isActive ? " courses-page__chip--active" : ""}`}
                                    style={
                                        isActive
                                            ? {
                                                  background: btnColor,
                                                  borderColor: "transparent",
                                                  color: "#fff",
                                                  boxShadow: `0 10px 28px ${btnColor}40`,
                                              }
                                            : undefined
                                    }
                                >
                                    {c}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </header>

            <div className="courses-page__toolbar">
                <div className="courses-page__searchWrap">
                    <svg
                        className="courses-page__searchIcon"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                    >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        className="courses-page__search"
                        placeholder="Search by course name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        aria-label="Search courses"
                    />
                </div>

                <p className="courses-page__count">
                    <strong>{filtered.length}</strong> course{filtered.length !== 1 ? "s" : ""} match
                </p>
            </div>

            {pendingRequests?.length > 0 && user && (
                <div className="courses-page__notice" style={{ borderColor: `${T.warning}55`, background: `${T.warning}0D` }}>
                    You have enrollment request(s) awaiting approval — check your dashboard for updates.
                </div>
            )}

            <div
                ref={gridRef}
                className="courses-page__grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                    gap: 26,
                    justifyContent: "center",
                    alignItems: "stretch",
                }}
                aria-label="Course catalog"
            >
                {filtered.map((c) => (
                    <div key={c.id} className="reveal-item courses-page__cardCell" style={{ display: "flex", justifyContent: "center" }}>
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
                <div className="courses-page__empty">
                    <div className="courses-page__emptyIcon" aria-hidden>
                        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </div>
                    <h3 className="courses-page__emptyTitle">No courses match</h3>
                    <p className="courses-page__emptyText">Try another category or search keyword.</p>
                    <Btn
                        size="sm"
                        variant="outline"
                        onClick={() => {
                            setSearch("");
                            setCat("All");
                            setSector("All");
                        }}
                        style={{ marginTop: 8, borderColor: T.primary, color: T.primary }}
                    >
                        Reset filters
                    </Btn>
                </div>
            )}

            {!user && (
                <div className="courses-page__cta glass-card">
                    <div className="rainbow-line" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3 }} />
                    <h3 style={{ fontSize: 22, marginBottom: 10, fontWeight: 800 }}>Ready to enroll?</h3>
                    <p style={{ color: T.muted, marginBottom: 22, maxWidth: 420, margin: "0 auto 22px", lineHeight: 1.65 }}>
                        Sign in to submit enrollment requests, track approvals, and access your learner dashboard.
                    </p>
                    <Btn size="lg" onClick={() => setPage("login")} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                        Sign in
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </Btn>
                </div>
            )}
        </div>
    );
}
