import { useState, useEffect } from "react";
import T from "../../theme/theme";
import { getShowcaseRating, getCategoryGradient, titleForShowcaseHeader, truncateTitle } from "../../utils/courseShowcase";
import ResilientImg from "../ResilientImg";
import CourseMediaBrandMark from "../CourseMediaBrandMark";
import { getCourseImageUrls } from "../../utils/courseImageUrls";

function StarRowFixed({ rating, reviewCount }) {
    const full = Math.min(5, Math.floor(rating + 0.25));
    const stars = [];
    for (let i = 0; i < 5; i++) {
        stars.push(
            <span key={i} style={{ color: i < full ? "#EAB308" : "#CBD5E1", fontSize: 14 }} aria-hidden>★</span>
        );
    }
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ display: "flex", gap: 1 }}>{stars}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>
                {rating.toFixed(1)}{" "}
                <span style={{ fontWeight: 500, color: T.muted }}>({reviewCount.toLocaleString("en-IN")})</span>
            </span>
        </div>
    );
}

export default function HomeShowcaseCard({ course, bestSeller, onOpen }) {
    const imageUrls = getCourseImageUrls(course);
    const [photoExhausted, setPhotoExhausted] = useState(false);
    const { rating, reviewCount } = getShowcaseRating(course);
    const gradient = getCategoryGradient(course.category);
    const headerTitle = titleForShowcaseHeader(course.name);
    const bodyTitle = truncateTitle(course.name, 48);

    useEffect(() => {
        setPhotoExhausted(false);
    }, [course.id]);

    return (
        <article
            className="home-showcase-card"
            style={{
                background: T.card,
                borderRadius: 14,
                overflow: "hidden",
                boxShadow: "0 8px 28px rgba(15, 23, 42, 0.08)",
                border: `1px solid ${T.cardBorder}`,
                display: "flex",
                flexDirection: "column",
                minHeight: 280,
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onClick={() => onOpen && onOpen(course)}
            onKeyDown={(e) => e.key === "Enter" && onOpen && onOpen(course)}
            role="button"
            tabIndex={0}
            aria-label={`View course: ${course.name}`}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(15, 23, 42, 0.12)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "0 8px 28px rgba(15, 23, 42, 0.08)";
            }}
        >
            <div
                style={{
                    position: "relative",
                    minHeight: 140,
                    padding: "16px 14px 18px",
                    display: "flex",
                    alignItems: "flex-end",
                    flex: 1,
                    overflow: "hidden",
                }}
            >
                {imageUrls.length > 0 && !photoExhausted ? (
                    <ResilientImg
                        urls={imageUrls}
                        alt=""
                        loading="lazy"
                        onExhausted={() => setPhotoExhausted(true)}
                        style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: "center top",
                        }}
                    />
                ) : (
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: gradient,
                        }}
                    />
                )}
                <div
                    aria-hidden
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(to top, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.35) 45%, rgba(15,23,42,0.08) 100%)",
                    }}
                />
                <CourseMediaBrandMark variant="showcase" />
                {bestSeller && (
                    <div
                        style={{
                            position: "absolute",
                            top: 10,
                            right: 0,
                            zIndex: 2,
                            background: "linear-gradient(90deg, #DC2626, #F97316)",
                            color: "#fff",
                            fontSize: 10,
                            fontWeight: 800,
                            letterSpacing: "0.06em",
                            padding: "5px 10px 5px 12px",
                            borderRadius: "4px 0 0 4px",
                            boxShadow: "0 4px 12px rgba(220,38,38,0.35)",
                        }}
                    >
                        BEST SELLER
                    </div>
                )}
                <h3
                    style={{
                        margin: 0,
                        fontSize: 12,
                        fontWeight: 800,
                        lineHeight: 1.35,
                        color: "#fff",
                        letterSpacing: "0.04em",
                        textShadow: "0 2px 12px rgba(0,0,0,0.25)",
                        display: "-webkit-box",
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        position: "relative",
                        zIndex: 2,
                    }}
                >
                    {headerTitle}
                </h3>
            </div>
            <div style={{ padding: "14px 16px 16px", flexShrink: 0 }}>
                <h4
                    style={{
                        margin: "0 0 10px",
                        fontSize: 15,
                        fontWeight: 700,
                        color: T.text,
                        lineHeight: 1.35,
                    }}
                >
                    {bodyTitle}
                </h4>
                <p style={{ margin: "0 0 6px", fontSize: 12, color: T.muted, fontStyle: "italic" }}>
                    Reviews
                </p>
                <StarRowFixed rating={rating} reviewCount={reviewCount} />
            </div>
        </article>
    );
}
