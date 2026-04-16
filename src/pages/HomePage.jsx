import { useEffect, useState } from "react";
import T from "../theme/theme";
import Btn from "../components/Btn";
import Tag from "../components/Tag";
import GeneralFAQ from "../components/GeneralFAQ";
import AnimatedCounter from "../components/AnimatedCounter";
import PartnerMarquee from "../components/PartnerMarquee";
import TechDomainStrip from "../components/TechDomainStrip";
import HomeComparison from "../components/HomeComparison";
import ProgramTimeline from "../components/ProgramTimeline";
import HeroHeadline from "../components/HeroHeadline";
import HomeTrendingCourses from "../components/home/HomeTrendingCourses";
import HomeRecentCarousel from "../components/home/HomeRecentCarousel";
import HomeHeroCarousel from "../components/home/HomeHeroCarousel";
import CourseDetailModal from "../components/CourseDetailModal";
import useScrollReveal, { useStaggerReveal } from "../hooks/useScrollReveal";

const TESTIMONIALS = [
    { name: "Priya S.", role: "AI Engineer at TCS", text: "Cramy transformed my career. The mentorship was world-class and I landed my dream job within 2 months of completing the course." },
    { name: "Arjun M.", role: "Full Stack Dev at Infosys", text: "The hands-on projects and live sessions made all the difference. I went from zero coding knowledge to a full-time developer role." },
    { name: "Sneha R.", role: "Data Analyst at Wipro", text: "The curriculum is cutting-edge and always up to date. I felt confident walking into interviews after Cramy's training." },
    { name: "Vikram K.", role: "Cloud Engineer at AWS", text: "98% placement rate is real! The career support team personally helped me crack interviews at top MNCs." },
    { name: "Ananya D.", role: "ML Specialist at Amazon", text: "Best investment I ever made. The AI course was incredibly thorough and the mentors were always available." },
    { name: "Rahul T.", role: "DevOps Lead at Flipkart", text: "From a fresher to a lead in 2 years — Cramy's ecosystem gave me the skills and confidence to grow fast." },
];

const DISCOVERY_PATHS = [
    { title: "I want to build apps", cat: "Web", desc: "Master MERN, React, and Scalable Backend Architecture.", icon: "web" },
    { title: "I want to lead AI", cat: "AI & ML", desc: "Dive into Deep Learning, Generative AI, and LLMs.", icon: "ai" },
    { title: "I want to secure systems", cat: "Security", desc: "Become an Ethical Hacking & Cybersecurity expert.", icon: "shield" },
];

function DiscoveryIcon({ name }) {
    const c = { width: 30, height: 30, stroke: "currentColor", fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
    if (name === "web") {
        return (
            <svg {...c} viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        );
    }
    if (name === "ai") {
        return (
            <svg {...c} viewBox="0 0 24 24" aria-hidden>
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                <circle cx="12" cy="12" r="4" />
            </svg>
        );
    }
    return (
        <svg {...c} viewBox="0 0 24 24" aria-hidden>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
    );
}

export default function HomePage({ setPage, courses = [], enrolledIds = [], onEnroll }) {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const heroRef = useScrollReveal({ threshold: 0.05 });
    const statsRef = useStaggerReveal({ staggerDelay: 100 });
    const discoveryRef = useStaggerReveal({ staggerDelay: 120 });
    const whyRef = useStaggerReveal({ staggerDelay: 150 });
    const founderRef = useScrollReveal();
    const ctaRef = useScrollReveal();
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 40;
            const y = (e.clientY / window.innerHeight - 0.5) * 40;
            setMousePos({ x, y });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const orbStyle = {
        "--mx": `${mousePos.x}px`,
        "--my": `${mousePos.y}px`
    };

    return (
        <div className="home-page">
            {/* ─── Hero Section ─────────────────────────────────────── */}
            <header className="responsive-hero hero-banner hero-banner--premium" style={{
                textAlign: "center", position: "relative", overflow: "hidden",
                minHeight: "min(88vh, 900px)", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
                <div className="hero-ambient" aria-hidden>
                    <div className="hero-ambient__blob hero-ambient__blob--a" />
                    <div className="hero-ambient__blob hero-ambient__blob--b" />
                </div>
                <div className="hero-orb hero-orb-1 hero-orb-interactive hero-orb--muted" style={orbStyle} />
                <div className="hero-orb hero-orb-teal-secondary hero-orb-interactive hero-orb--muted" style={{ ...orbStyle, "--mx": `${-mousePos.x * 0.5}px`, "--my": `${-mousePos.y * 0.6}px` }} />

                <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
                    <Tag color={T.primary} className="tag--shimmer"><span className="hero-tag-pulse">🚀</span> India's #1 Premium Skill Academy</Tag>
                    <div className="fadeUp">
                        <HeroHeadline />
                    </div>
                    <p className="hero-lede" style={{
                        maxWidth: 560, margin: "0 auto 22px", fontWeight: 400,
                    }}>
                        Experience India's most results-driven learning ecosystem. Guided by industry architects, powered by real-world labs, and engineered for your professional breakthrough.
                    </p>

                    <div className="trust-row">
                        {[
                            { icon: "👨‍🎓", text: "10,000+ Learners" },
                            { icon: "🏆", text: "98% Placements" },
                            { icon: "⭐", text: "4.9/5 Rating" },
                        ].map((b, i) => (
                            <div key={i} className="trust-pill">
                                <span className="trust-pill__ico">{b.icon}</span>
                                {b.text}
                            </div>
                        ))}
                    </div>

                    <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
                        <Btn size="lg" onClick={() => setPage("courses")}>
                            Explore Courses →
                        </Btn>
                        <Btn size="lg" variant="outline" onClick={() => setPage("contact")}>
                            Get expert callback
                        </Btn>
                        <Btn size="lg" variant="ghost" onClick={() => setPage("about")} style={{ color: T.muted }}>
                            Why Cramy?
                        </Btn>
                    </div>
                </div>

                <div className="hero-banner__rule" />
            </header>

            <PartnerMarquee />

            <HomeHeroCarousel setPage={setPage} />

            <TechDomainStrip />

            <HomeTrendingCourses
                courses={courses}
                setPage={setPage}
                onViewCourse={(c) => setSelectedCourse(c)}
            />

            <HomeRecentCarousel
                courses={courses}
                onViewCourse={(c) => setSelectedCourse(c)}
            />

            {/* ─── Quick Stats Section ─────────────────────────────── */}
            <section className="responsive-section home-stats-section" style={{ maxWidth: 1100, margin: "0 auto" }}>
                <div ref={statsRef} className="responsive-grid-4">
                    {[
                        { label: "Active Learners", val: 10000, suffix: "+", tone: "teal", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> },
                        { label: "Expert Instructors", val: 150, suffix: "+", tone: "purple", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg> },
                        { label: "Industry Projects", val: 500, suffix: "+", tone: "teal", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg> },
                        { label: "Placement Rate", val: 98, suffix: "%", tone: "purple", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg> },
                    ].map((s, i) => (
                        <div
                            key={i}
                            className={`home-stat-card reveal-item home-stat-card--${s.tone}`}
                        >
                            <div className="home-stat-card__icon" aria-hidden>{s.icon}</div>
                            <div className="home-stat-card__value">
                                <AnimatedCounter end={s.val} suffix={s.suffix} duration={2000} />
                            </div>
                            <div className="home-stat-card__label">{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── Course Discovery Section ───────────────────────────── */}
            <section className="responsive-section section-discovery">
                <div className="section-discovery__inner">
                    <div className="reveal-item" style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 28px" }}>
                        <Tag color={T.secondary} className="tag--shimmer">Personalized Path</Tag>
                        <h2 className="section-title">
                            Find Your <span className="gradient-text">Dream Career</span> Path
                        </h2>
                        <p className="section-sub">
                            Not sure where to start? Tell us your goal and we'll suggest the perfect bootcamp.
                        </p>
                    </div>

                    <div ref={discoveryRef} className="discovery-grid">
                        {DISCOVERY_PATHS.map((path, i) => (
                            <div
                                key={i}
                                className={`discovery-card discovery-card--${i} reveal-item`}
                                onClick={() => setPage("courses")}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => e.key === "Enter" && setPage("courses")}
                            >
                                <div className="discovery-card__icon">
                                    <DiscoveryIcon name={path.icon} />
                                </div>
                                <h3 className="discovery-card__title">{path.title}</h3>
                                <p className="discovery-card__desc">{path.desc}</p>
                                <Btn size="sm" variant="outline" style={{ border: `1px solid ${T.primary}45`, color: T.primary }}>
                                    Explore {path.cat} Path
                                </Btn>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* ─── Why Cramy Section ───────────────────────────────── */}
            <section className="responsive-section-lg section-why section-why--aligned" style={{ position: "relative", overflow: "hidden" }}>
                <div className="section-why__mesh" aria-hidden />
                <div className="section-why__content">
                    <div className="section-why__intro">
                        <Tag color={T.primary} className="tag--shimmer">Premium Advantage</Tag>
                        <h2 className="section-title">
                            Why learn with <span className="gradient-text">Cramy</span>?
                        </h2>
                        <p className="section-sub" style={{ marginBottom: 48 }}>
                            We don't just teach — we build careers. Our holistic approach covers hands-on learning, mentorship, and real-world job placement.
                        </p>
                    </div>

                    <div ref={whyRef} className="responsive-grid-3 section-why__grid" style={{ maxWidth: 1100, margin: "0 auto" }}>
                        {[
                            { title: "Personal Mentorship", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>, desc: "No generic advice. Industry veterans analyze your progress and craft a personalized growth strategy for your career." },
                            { title: "Live Curriculum", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><ellipse cx="12" cy="12" rx="2" ry="6"></ellipse></svg>, desc: "Our course material is updated weekly to align with the latest industry standards and emerging technologies." },
                            { title: "Career Connect", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>, desc: "Join our exclusive hiring partner network. Get interview prep, resume reviews, and direct referrals to top companies." }
                        ].map((f, i) => (
                            <div key={i} className="reveal-item feature-card-pro">
                                <div className="feature-card-pro__icon">{f.icon}</div>
                                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, color: T.text }}>{f.title}</h3>
                                <p style={{ color: T.muted, lineHeight: 1.7 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <HomeComparison setPage={setPage} />

            <ProgramTimeline />

            {/* ─── Testimonials Marquee ─────────────────────────────── */}
            <section className="responsive-section" style={{
                background: T.surface,
                borderTop: `1px solid ${T.cardBorder}`,
                borderBottom: `1px solid ${T.cardBorder}`,
            }}>
                <div style={{ textAlign: "center", marginBottom: 40 }}>
                    <Tag color={T.secondary} className="tag--shimmer">Student Stories</Tag>
                    <h2 className="section-title" style={{ marginTop: 16 }}>
                        Hear from Our <span className="gradient-text">Alumni</span>
                    </h2>
                </div>
                <div className="marquee-container marquee-container--testimonials" style={{ paddingBottom: 8 }}>
                    <div className="marquee-track marquee-track--testimonials" style={{ gap: 24 }}>
                        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                            <div key={i} className="testimonial-card-pro" style={{
                                minWidth: 340, maxWidth: 380, padding: 28, background: T.card,
                                borderRadius: 20, border: `1px solid ${T.cardBorder}`,
                                marginRight: 24, flexShrink: 0,
                                boxShadow: `0 4px 20px rgba(15, 23, 42, 0.04)`,
                            }}>
                                {/* Stars */}
                                <div style={{ marginBottom: 14, color: "#FBBF24", fontSize: 14, letterSpacing: 2 }}>★★★★★</div>
                                <p style={{ 
                                    color: T.text, fontSize: 14, lineHeight: 1.7, marginBottom: 20, 
                                    fontStyle: "italic", opacity: 0.85, whiteSpace: "normal" 
                                }}>
                                    "{t.text}"
                                </p>
                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: "50%",
                                        background: T.gradientPrimary, display: "flex",
                                        alignItems: "center", justifyContent: "center",
                                        color: "#fff", fontWeight: 800, fontSize: 14,
                                    }}>
                                        {t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{t.name}</div>
                                        <div style={{ fontSize: 12, color: T.primary, fontWeight: 600 }}>{t.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Meet Our Founder ─────────────────────────────────── */}
            <section className="responsive-section" style={{
                background: `linear-gradient(to right, #F8FAFC, #FFFFFF, #F8FAFC)`,
                borderBottom: `1px solid ${T.cardBorder}`
            }}>
                <div ref={founderRef} className="responsive-founder-grid reveal" style={{ maxWidth: 1000, margin: "0 auto" }}>
                    <div style={{ position: "relative" }}>
                        <div className="img-hover-zoom" style={{
                            width: "100%", aspectRatio: "1/1", borderRadius: 32, overflow: "hidden",
                            border: `1px solid ${T.cardBorder}`, boxShadow: `0 20px 40px rgba(15, 23, 42, 0.05)`
                        }}>
                            <img
                                src="/assets/ceo.jpg"
                                alt="Gokul - Visionary Founder and CEO of Cramy EdTech"
                                loading="lazy"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        </div>
                        {/* Status chip */}
                        <div className="breathe-glow" style={{
                            position: "absolute", bottom: 20, right: -20, background: T.bg,
                            border: `1px solid ${T.primary}`, padding: "10px 20px", borderRadius: 16,
                            display: "flex", alignItems: "center", gap: 10, boxShadow: `0 10px 30px rgba(0, 0, 0, 0.1)`
                        }}>
                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981", boxShadow: "0 0 10px #10B981" }} />
                            <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>Gokul (CEO) – Building Futures</span>
                        </div>
                    </div>
                    <div>
                        <Tag color={T.primary}>Meet Our Founder</Tag>
                        <h2 className="section-title" style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: T.text, margin: "20px 0", textAlign: "left" }}>
                            Building the <span className="gradient-text">future</span> of education.
                        </h2>
                        <p style={{ color: T.muted, fontSize: 18, lineHeight: 1.8, marginBottom: 24 }}>
                            "I started Cramy because I saw too many talented individuals being held back by outdated systems. We're here to provide the tools, the mentorship, and the opportunities you need to succeed in the modern tech landscape."
                        </p>
                        <div style={{ display: "flex", gap: 30 }}>
                            <div>
                                <div className="font-heading" style={{ fontSize: 28, fontWeight: 800, color: T.primary }}>
                                    <AnimatedCounter end={10000} suffix="+" duration={2500} />
                                </div>
                                <div style={{ fontSize: 12, color: T.muted, textTransform: "uppercase", letterSpacing: 1 }}>Students Mentored</div>
                            </div>
                            <div style={{ width: 1, height: 50, background: T.cardBorder }} />
                            <div>
                                <div className="font-heading" style={{ fontSize: 28, fontWeight: 800, color: T.primary }}>
                                    <AnimatedCounter end={98} suffix="%" duration={2000} />
                                </div>
                                <div style={{ fontSize: 12, color: T.muted, textTransform: "uppercase", letterSpacing: 1 }}>Success Ratio</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── CTA (card layout — no full-bleed gradient band) ─── */}
            <section ref={ctaRef} className="responsive-section-lg reveal cta-section">
                <div className="cta-section__wrap">
                    <div className="cta-panel">
                        <div className="cta-panel__glow" aria-hidden />
                        <div className="cta-panel__glow cta-panel__glow--b" aria-hidden />
                        <p className="cta-panel__eyebrow">Start your journey</p>
                        <h2 className="cta-panel__title">
                            Ready to transform<br />
                            <span className="cta-panel__title-accent">your career?</span>
                        </h2>
                        <p className="cta-panel__lede">
                            Join 10,000+ learners who've upgraded their skills and landed roles with mentor-led programs and real projects.
                        </p>
                        <div className="cta-panel__actions">
                            <Btn size="lg" onClick={() => setPage("courses")}>
                                Browse courses
                            </Btn>
                            <Btn size="lg" variant="outline" onClick={() => setPage("contact")} style={{
                                borderColor: `${T.primary}55`,
                                color: T.primary,
                            }}>
                                Talk to us
                            </Btn>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <GeneralFAQ />

            {selectedCourse && (
                <CourseDetailModal
                    course={selectedCourse}
                    onClose={() => setSelectedCourse(null)}
                    onEnroll={(id) => {
                        setSelectedCourse(null);
                        onEnroll && onEnroll(id);
                    }}
                    enrolled={enrolledIds?.includes(selectedCourse.id)}
                />
            )}
        </div>
    );
}
