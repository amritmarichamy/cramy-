import { useMemo, useState } from "react";
import T from "../../theme/theme";
import Btn from "../Btn";
import HomeShowcaseCard from "./HomeShowcaseCard";

export default function HomeTrendingCourses({ courses, setPage, onViewCourse }) {
    const categories = useMemo(() => {
        const set = new Set(courses.map((c) => c.category).filter(Boolean));
        return ["All", ...[...set].sort((a, b) => a.localeCompare(b))];
    }, [courses]);

    const [cat, setCat] = useState("All");

    const trending = useMemo(() => {
        const filtered = cat === "All" ? courses : courses.filter((c) => c.category === cat);
        return [...filtered]
            .sort((a, b) => (b.enrolled || 0) - (a.enrolled || 0))
            .slice(0, 8);
    }, [courses, cat]);

    return (
        <section
            className="responsive-section home-trending-section"
            aria-labelledby="trending-courses-heading"
            style={{
                maxWidth: 1220,
                margin: "0 auto",
                paddingTop: 56,
                paddingBottom: 48,
            }}
        >
            <div style={{ paddingLeft: 8, paddingRight: 8 }}>
                <h2
                    id="trending-courses-heading"
                    style={{
                        fontSize: "clamp(24px, 3.5vw, 32px)",
                        fontWeight: 800,
                        color: T.text,
                        marginBottom: 20,
                        letterSpacing: "-0.02em",
                    }}
                >
                    Trending Courses
                </h2>

                <div
                    className="home-trending-categories"
                    style={{
                        display: "flex",
                        flexWrap: "nowrap",
                        alignItems: "center",
                        gap: "4px 8px",
                        marginBottom: 28,
                        borderBottom: `1px solid ${T.cardBorder}`,
                        paddingBottom: 4,
                        overflowX: "auto",
                    }}
                >
                    {categories.map((c) => {
                        const active = cat === c;
                        return (
                            <button
                                key={c}
                                type="button"
                                onClick={() => setCat(c)}
                                style={{
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    padding: "10px 12px 14px",
                                    fontSize: 13,
                                    fontWeight: active ? 800 : 600,
                                    color: active ? "#1e3a5f" : T.muted,
                                    position: "relative",
                                    transition: "color 0.2s ease",
                                }}
                            >
                                {c}
                                {active && (
                                    <span
                                        style={{
                                            position: "absolute",
                                            left: 8,
                                            right: 8,
                                            bottom: 0,
                                            height: 3,
                                            borderRadius: 3,
                                            background: "#1e3a8a",
                                        }}
                                        aria-hidden
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="home-trending-grid">
                    {trending.length === 0 ? (
                        <p style={{ gridColumn: "1 / -1", textAlign: "center", color: T.muted, padding: 32 }}>
                            No courses in this category yet. Try &ldquo;All&rdquo; or browse the full catalog.
                        </p>
                    ) : (
                        trending.map((course, i) => (
                            <HomeShowcaseCard
                                key={course.id}
                                course={course}
                                bestSeller={i < 2}
                                onOpen={onViewCourse}
                            />
                        ))
                    )}
                </div>

                <div style={{ textAlign: "center", marginTop: 40 }}>
                    <Btn
                        size="lg"
                        onClick={() => setPage("courses")}
                        style={{
                            background: "#2563EB",
                            boxShadow: "0 8px 24px rgba(37, 99, 235, 0.35)",
                            minWidth: 220,
                        }}
                    >
                        Browse All Courses
                    </Btn>
                    <p
                        style={{
                            marginTop: 14,
                            fontSize: 15,
                            color: T.muted,
                            fontStyle: "italic",
                        }}
                    >
                        Explore our wide range of courses.
                    </p>
                </div>
            </div>
        </section>
    );
}
