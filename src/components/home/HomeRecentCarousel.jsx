import { useMemo, useRef } from "react";
import T from "../../theme/theme";
import HomeShowcaseCard from "./HomeShowcaseCard";

export default function HomeRecentCarousel({ courses, onViewCourse }) {
    const scrollerRef = useRef(null);

    const recent = useMemo(() => {
        const numId = (c) => {
            const n = Number(c.id);
            return Number.isFinite(n) ? n : 0;
        };
        return [...courses]
            .sort((a, b) => numId(b) - numId(a))
            .slice(0, 12);
    }, [courses]);

    const scroll = (dir) => {
        const el = scrollerRef.current;
        if (!el) return;
        const delta = Math.min(el.clientWidth * 0.85, 340);
        el.scrollBy({ left: dir * delta, behavior: "smooth" });
    };

    return (
        <section
            className="responsive-section home-recent-section"
            aria-labelledby="recent-additions-heading"
            style={{
                maxWidth: 1220,
                margin: "0 auto",
                paddingTop: 8,
                paddingBottom: 56,
            }}
        >
            <div style={{ paddingLeft: 8, paddingRight: 8 }}>
                <h2
                    id="recent-additions-heading"
                    style={{
                        fontSize: "clamp(24px, 3.5vw, 32px)",
                        fontWeight: 800,
                        color: T.text,
                        marginBottom: 24,
                        letterSpacing: "-0.02em",
                    }}
                >
                    Recent Additions
                </h2>

                <div style={{ position: "relative" }}>
                    <button
                        type="button"
                        aria-label="Scroll recent courses left"
                        onClick={() => scroll(-1)}
                        className="home-carousel-nav home-carousel-nav--prev"
                        style={{
                            position: "absolute",
                            left: -6,
                            top: "50%",
                            transform: "translateY(-50%)",
                            zIndex: 2,
                            width: 44,
                            height: 44,
                            borderRadius: "50%",
                            border: `1px solid ${T.cardBorder}`,
                            background: "rgba(255,255,255,0.95)",
                            boxShadow: "0 8px 24px rgba(15,23,42,0.12)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: T.text,
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        aria-label="Scroll recent courses right"
                        onClick={() => scroll(1)}
                        className="home-carousel-nav home-carousel-nav--next"
                        style={{
                            position: "absolute",
                            right: -6,
                            top: "50%",
                            transform: "translateY(-50%)",
                            zIndex: 2,
                            width: 44,
                            height: 44,
                            borderRadius: "50%",
                            border: `1px solid ${T.cardBorder}`,
                            background: "rgba(255,255,255,0.95)",
                            boxShadow: "0 8px 24px rgba(15,23,42,0.12)",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: T.text,
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>

                    <div
                        ref={scrollerRef}
                        className="home-recent-scroller"
                        style={{
                            display: "flex",
                            gap: 20,
                            overflowX: "auto",
                            scrollSnapType: "x mandatory",
                            paddingBottom: 8,
                            scrollBehavior: "smooth",
                            marginLeft: 36,
                            marginRight: 36,
                            WebkitOverflowScrolling: "touch",
                        }}
                    >
                        {recent.map((course) => (
                            <div
                                key={course.id}
                                style={{
                                    flex: "0 0 min(280px, 78vw)",
                                    scrollSnapAlign: "start",
                                }}
                            >
                                <HomeShowcaseCard course={course} onOpen={onViewCourse} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
