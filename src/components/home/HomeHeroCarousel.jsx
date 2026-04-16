import { useEffect, useState } from "react";
import T from "../../theme/theme";
import Btn from "../Btn";

const SLIDES = [
    {
        eyebrow: "Placement-first learning",
        title: "Programs built for real job outcomes",
        lede: "Mentor-led tracks, live projects, and hiring support designed around what employers actually ask for.",
        cta: "Browse courses",
        page: "courses",
        tone: "teal",
    },
    {
        eyebrow: "Industry mentors",
        title: "Learn from people who ship products",
        lede: "Weekly live sessions, code reviews, and career feedback from practitioners—not just recorded theory.",
        cta: "View services",
        page: "services",
        tone: "purple",
    },
    {
        eyebrow: "Flexible & intensive",
        title: "Study around your schedule",
        lede: "Structured pathways with clear milestones so you stay accountable without burning out.",
        cta: "Talk to us",
        page: "contact",
        tone: "teal",
    },
];

export default function HomeHeroCarousel({ setPage }) {
    const [i, setI] = useState(0);

    useEffect(() => {
        const t = window.setInterval(() => {
            setI((prev) => (prev + 1) % SLIDES.length);
        }, 6500);
        return () => window.clearInterval(t);
    }, []);

    const slide = SLIDES[i];

    return (
        <section
            className="home-hero-carousel"
            aria-roledescription="carousel"
            aria-label="Highlights"
            style={{
                maxWidth: 1220,
                margin: "0 auto",
                padding: "8px 20px 48px",
            }}
        >
            <div
                style={{
                    position: "relative",
                    borderRadius: 24,
                    overflow: "hidden",
                    border: `1px solid ${T.cardBorder}`,
                    background: `linear-gradient(135deg, ${T.primary}0D 0%, ${T.surface} 45%, ${T.secondary}0A 100%)`,
                    boxShadow: "0 20px 50px rgba(15, 23, 42, 0.06)",
                    minHeight: 280,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "clamp(28px, 5vw, 48px)",
                }}
            >
                <div
                    aria-hidden
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "radial-gradient(ellipse 80% 70% at 100% 0%, rgba(13,148, 136, 0.12), transparent 55%)",
                        pointerEvents: "none",
                    }}
                />
                <div style={{ position: "relative", zIndex: 1, maxWidth: 640 }}>
                    <p
                        style={{
                            fontSize: 12,
                            fontWeight: 800,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                            color: T.primary,
                            margin: "0 0 12px",
                        }}
                    >
                        {slide.eyebrow}
                    </p>
                    <h2
                        style={{
                            fontSize: "clamp(24px, 4vw, 34px)",
                            fontWeight: 800,
                            color: T.text,
                            margin: "0 0 14px",
                            letterSpacing: "-0.03em",
                            lineHeight: 1.15,
                        }}
                    >
                        {slide.title}
                    </h2>
                    <p style={{ fontSize: 16, color: T.muted, lineHeight: 1.65, margin: "0 0 22px" }}>{slide.lede}</p>
                    <Btn size="md" onClick={() => setPage(slide.page)}>
                        {slide.cta}
                    </Btn>
                </div>

                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginTop: 28,
                        flexWrap: "wrap",
                    }}
                >
                    {SLIDES.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            aria-label={`Slide ${idx + 1}`}
                            aria-current={idx === i ? "true" : undefined}
                            onClick={() => setI(idx)}
                            style={{
                                width: idx === i ? 28 : 10,
                                height: 10,
                                borderRadius: 999,
                                border: "none",
                                cursor: "pointer",
                                background: idx === i ? T.primary : `${T.primary}35`,
                                transition: "width 0.25s ease, background 0.2s",
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
