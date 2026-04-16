import { useState, useEffect } from "react";
import T from "../theme/theme";
import Btn from "./Btn";
import Tag from "./Tag";
import { resolveBrochureUrl } from "../config/api";
import ResilientImg from "./ResilientImg";
import CourseMediaBrandMark from "./CourseMediaBrandMark";
import { getCourseImageUrls } from "../utils/courseImageUrls";
import { mergeCourseFaqs } from "../utils/courseFaqs";
import { formatCourseSegregation } from "../utils/courseSegregation";
import CourseJobOutlookChart from "./CourseJobOutlookChart";

export default function CourseDetailModal({ course, onClose, onEnroll, enrolled }) {
    const [heroExhausted, setHeroExhausted] = useState(false);
    const heroUrls = course ? getCourseImageUrls(course) : [];

    useEffect(() => {
        setHeroExhausted(false);
    }, [course?.id]);

    if (!course) return null;

    const faqs = mergeCourseFaqs(course, 6);
    const segregation = formatCourseSegregation(course);

    const openBrochure = () => {
        const href = resolveBrochureUrl(course.brochureUrl);
        if (!href) return;
        window.open(href, "_blank", "noopener,noreferrer");
    };

    return (
        <div style={{
            position: "fixed", inset: 0, zIndex: 1000,
            background: T.bg, // Full background instead of overlay
            display: "flex", flexDirection: "column"
        }}>
            {/* Close Button - Fixed at top right */}
            <button type="button" onClick={onClose} style={{
                position: "absolute", top: 30, right: 30, zIndex: 100,
                width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.92)",
                border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 24,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)", boxShadow: `0 12px 28px rgba(15,23,42,0.08)`,
                backdropFilter: "blur(12px)",
            }} onMouseEnter={e => { e.currentTarget.style.transform = "rotate(90deg) scale(1.06)"; e.currentTarget.style.boxShadow = `0 16px 36px rgba(13,148,136,0.15)`; }} onMouseLeave={e => { e.currentTarget.style.transform = "rotate(0) scale(1)"; e.currentTarget.style.boxShadow = `0 12px 28px rgba(15,23,42,0.08)`; }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            {/* Main Scrollable Area */}
            <div style={{ overflowY: "auto", flex: 1, paddingBottom: 100 }}>
                {/* Hero Header Section */}
                <div style={{
                    padding: "80px 40px 60px",
                    background: `linear-gradient(165deg, ${T.primary}12 0%, rgba(255,255,255,0) 55%),
                                 linear-gradient(135deg, ${T.secondary}08 0%, transparent 50%)`,
                    borderBottom: `1px solid ${T.cardBorder}`,
                    textAlign: "center"
                }}>
                    <div style={{ maxWidth: 900, margin: "0 auto" }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 8 }}>
                            <Tag color={T.primary}>{segregation}</Tag>
                            <Tag color={T.secondary}>Certificate included</Tag>
                            {course.offerPromo?.code && (
                                <Tag color={T.primary}>Offer: {course.offerPromo.code}</Tag>
                            )}
                        </div>
                        <h1 style={{
                            fontSize: "clamp(40px, 8vw, 72px)",
                            fontWeight: 700, color: T.text, margin: "24px 0 20px",
                            letterSpacing: "-0.035em", lineHeight: 1.1
                        }}>{course.name}</h1>
                        <div style={{ maxWidth: 720, margin: "0 auto 28px", textAlign: "left" }}>
                            <h2 style={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: T.primary, margin: "0 0 12px" }}>
                                Course description
                            </h2>
                            <p style={{ color: T.muted, fontSize: 18, lineHeight: 1.65, margin: 0 }}>{course.desc}</p>
                        </div>

                        {heroUrls.length > 0 && !heroExhausted && (
                            <div style={{
                                position: "relative",
                                margin: "0 auto 24px", maxWidth: 560, borderRadius: 20, overflow: "hidden",
                                border: `1px solid ${T.cardBorder}`, boxShadow: `0 12px 32px rgba(15, 23, 42, 0.07)`,
                            }}>
                                <ResilientImg
                                    urls={heroUrls}
                                    alt={`${course.name} — course overview and curriculum highlights at Cramy`}
                                    onExhausted={() => setHeroExhausted(true)}
                                    style={{
                                        width: "100%",
                                        height: "auto",
                                        maxHeight: 280,
                                        aspectRatio: "4 / 3",
                                        objectFit: "cover",
                                        objectPosition: "center top",
                                        display: "block",
                                    }}
                                />
                                <CourseMediaBrandMark variant="hero" />
                            </div>
                        )}

                        {course.gallery && course.gallery.length > 0 && (
                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                                gap: 10,
                                maxWidth: 560,
                                margin: "0 auto 28px",
                            }}>
                                {course.gallery.map((src, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            borderRadius: 12,
                                            overflow: "hidden",
                                            border: `1px solid ${T.cardBorder}`,
                                            aspectRatio: "4/3",
                                            background: T.surface,
                                            maxHeight: 100,
                                        }}
                                    >
                                        <img
                                            src={src}
                                            alt=""
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", maxHeight: 100 }}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* CTA — fee shown only after Enroll (payment step) */}
                        <div style={{
                            display: "flex", flexDirection: "column", alignItems: "center", gap: 28,
                            padding: "44px 40px 40px",
                            background: `linear-gradient(180deg, rgba(255,255,255,0.98) 0%, ${T.surface} 100%)`,
                            borderRadius: 36,
                            border: `1px solid rgba(13, 148, 136, 0.12)`,
                            boxShadow: `0 1px 0 rgba(255,255,255,0.9) inset, 0 28px 60px rgba(15, 23, 42, 0.07), 0 0 0 1px rgba(109, 40, 217, 0.06)`,
                            maxWidth: 520, margin: "0 auto",
                            position: "relative",
                        }}>
                            <p style={{ textAlign: "center", color: T.muted, fontSize: 15, lineHeight: 1.65, maxWidth: 400, margin: 0 }}>
                                Pricing and UPI / QR payment details appear in the next step after you tap <strong>Enroll Now</strong>.
                            </p>
                            <div style={{
                                display: "flex", flexWrap: "wrap", gap: 14, width: "100%", justifyContent: "center",
                            }}>
                                <Btn size="lg" onClick={() => onEnroll(course.id)} disabled={enrolled} style={{ flex: "1 1 200px", minWidth: 0, fontSize: 17, height: 58, fontWeight: 700 }}>
                                    {enrolled ? "Already Enrolled" : "Enroll Now"}
                                </Btn>
                                {course.brochureUrl && (
                                    <Btn
                                        size="lg"
                                        variant="outline"
                                        type="button"
                                        onClick={openBrochure}
                                        title="Download course brochure (PDF)"
                                        style={{
                                            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
                                            height: 58, flex: "0 1 auto", minWidth: 140, paddingLeft: 22, paddingRight: 22,
                                            fontWeight: 700,
                                        }}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                        Brochure
                                    </Btn>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div style={{ maxWidth: 1100, margin: "60px auto", padding: "0 40px" }}>
                    <div style={{ marginBottom: 56 }}>
                        <CourseJobOutlookChart course={course} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80 }}>
                        {/* Curriculum */}
                        <div>
                            <h3 style={{ fontSize: 28, fontWeight: 700, color: T.text, marginBottom: 32, display: "flex", alignItems: "center", gap: 14 }}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={T.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                                Course Curriculum
                            </h3>
                            <div style={{ display: "grid", gap: 16 }}>
                                {course.curriculum ? course.curriculum.map((item, i) => (
                                    <div key={i} style={{
                                        display: "flex", gap: 16, fontSize: 16, color: T.text,
                                        alignItems: "flex-start", padding: "16px 20px", background: T.surface,
                                        borderRadius: 16, border: `1px solid ${T.cardBorder}`
                                    }}>
                                        <span style={{ color: T.primary, fontWeight: 900 }}>{String(i + 1).padStart(2, '0')}</span>
                                        <span style={{ lineHeight: 1.5 }}>{item}</span>
                                    </div>
                                )) : (
                                    <p style={{ color: T.muted, fontSize: 16 }}>Curriculum details coming soon...</p>
                                )}
                            </div>
                        </div>

                        {/* Side Info */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
                            {/* Benefits */}
                            <div>
                                <h3 style={{ fontSize: 28, fontWeight: 700, color: T.text, marginBottom: 32, display: "flex", alignItems: "center", gap: 14 }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={T.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"></path></svg>
                                    Why This Course?
                                </h3>
                                <div style={{ display: "grid", gap: 16 }}>
                                    {course.benefits ? course.benefits.map((benefit, i) => (
                                        <div key={i} style={{ display: "flex", gap: 16, fontSize: 16, color: T.text, alignItems: "center" }}>
                                            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#10B98120", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                            </div>
                                            <span>{benefit}</span>
                                        </div>
                                    )) : (
                                        <p style={{ color: T.muted, fontSize: 16 }}>Benefit details coming soon...</p>
                                    )}
                                </div>
                            </div>

                            {/* Program Details */}
                            <div style={{ padding: 32, background: T.surface, borderRadius: 24, border: `1px solid ${T.cardBorder}`, display: "flex", flexDirection: "column", gap: 24 }}>
                                <div style={{ fontSize: 16, fontWeight: 700, color: T.text, display: "flex", alignItems: "center", gap: 12 }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={T.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                    Duration: <span style={{ color: T.primary }}>{course.duration}</span>
                                </div>
                                <div style={{ fontSize: 16, fontWeight: 700, color: T.text, display: "flex", alignItems: "center", gap: 12 }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={T.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                        <circle cx="12" cy="8" r="6" />
                                        <path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12" />
                                    </svg>
                                    Certificate: <span style={{ color: T.primary }}>Included on completion</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    {faqs.length > 0 && (
                        <div style={{ marginTop: 100, borderTop: `1px solid ${T.cardBorder}`, paddingTop: 80 }}>
                            <h3 style={{ fontSize: 36, fontWeight: 700, color: T.text, marginBottom: 48, textAlign: "center" }}>
                                Frequently Asked Questions
                            </h3>
                            <div style={{ display: "grid", gap: 16, maxWidth: 800, margin: "0 auto" }}>
                                {faqs.map((faq, i) => (
                                    <details key={i} style={{
                                        background: T.surface, borderRadius: 20, border: `1px solid ${T.cardBorder}`,
                                        cursor: "pointer", transition: "all 0.3s"
                                    }}>
                                        <summary style={{ padding: "24px 32px", fontWeight: 700, fontSize: 18, color: T.text, listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                            {faq.q}
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                                        </summary>
                                        <div style={{ padding: "0 32px 24px", color: T.muted, fontSize: 16, lineHeight: 1.8 }}>
                                            {faq.a}
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
