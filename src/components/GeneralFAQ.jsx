import { useState } from "react";
import T from "../theme/theme";
import useScrollReveal from "../hooks/useScrollReveal";

const FAQS = [
    {
        q: "What is Cramy?",
        a: "Cramy is India's premium skill development platform offering results-driven courses with 1-on-1 mentorship, hands-on industry projects, and dedicated placement support for aspiring tech professionals."
    },
    {
        q: "How do I enroll in a course?",
        a: "Simply browse our 22+ premium courses, click on 'View Details' to learn more, and then 'Enroll Now'. You can start learning instantly after a quick payment confirmation — no complicated sign-up process!"
    },
    {
        q: "Is there any placement support?",
        a: "Absolutely! We maintain a 98% placement success ratio with a dedicated career cell, 50+ hiring partners, mock interviews, resume building workshops, and direct referrals to top-tier companies across India."
    },
    {
        q: "Can I access the courses after completion?",
        a: "Yes! Once enrolled, you have lifetime access to all course materials, future updates, and our exclusive alumni community. You'll always stay current with the latest industry trends."
    },
    {
        q: "What makes Cramy different from other EdTech platforms?",
        a: "Unlike mass-market platforms, Cramy focuses on quality over quantity. We offer personalized 1-on-1 mentorship, weekly-updated curriculum, real-world industry projects, and a dedicated placement cell — all designed for career outcomes, not just certificates."
    }
];

export default function GeneralFAQ() {
    const [openIndex, setOpenIndex] = useState(null);
    const sectionRef = useScrollReveal();

    return (
        <section ref={sectionRef} className="reveal" style={{ padding: "100px 40px", background: T.bg }}>
            <div style={{ maxWidth: 800, margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: 60 }}>
                    <div style={{
                        display: "inline-block", padding: "6px 16px", borderRadius: 100,
                        background: `${T.primary}15`, color: T.primary, fontSize: 13,
                        fontWeight: 800, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16
                    }}>FAQ</div>
                    <h2 className="section-title" style={{ fontSize: 42, letterSpacing: "-0.03em" }}>
                        Questions? <span className="gradient-text">Answered.</span>
                    </h2>
                    <p style={{ color: T.muted, fontSize: 15, maxWidth: 480, margin: "12px auto 0", lineHeight: 1.7 }}>
                        Everything you need to know about Cramy. Can't find what you're looking for? Reach out to our support team.
                    </p>
                </div>

                <div style={{ display: "grid", gap: 16 }}>
                    {FAQS.map((faq, i) => (
                        <div key={i} style={{
                            background: T.surface, borderRadius: 24, border: `1px solid ${T.cardBorder}`,
                            overflow: "hidden", transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                            boxShadow: openIndex === i ? `0 10px 30px rgba(15, 23, 42, 0.06)` : "none",
                        }}>
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                style={{
                                    width: "100%", padding: "24px 32px", display: "flex",
                                    justifyContent: "space-between", alignItems: "center",
                                    background: "none", border: "none", cursor: "pointer", textAlign: "left"
                                }}
                            >
                                <span style={{ fontSize: 18, fontWeight: 700, color: T.text }}>{faq.q}</span>
                                <div style={{
                                    width: 32, height: 32, borderRadius: "50%",
                                    background: openIndex === i ? T.primary : `${T.primary}10`,
                                    color: openIndex === i ? "#fff" : T.primary,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                                    transform: openIndex === i ? "rotate(180deg)" : "rotate(0)",
                                    flexShrink: 0,
                                }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                                </div>
                            </button>
                            <div style={{
                                maxHeight: openIndex === i ? "300px" : "0",
                                overflow: "hidden", transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                                background: openIndex === i ? `${T.primary}05` : "transparent"
                            }}>
                                <div style={{ padding: "0 32px 24px", color: T.muted, lineHeight: 1.8, fontSize: 16 }}>
                                    {faq.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* FAQ Structured Data for SEO */}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": FAQS.map(faq => ({
                    "@type": "Question",
                    "name": faq.q,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": faq.a
                    }
                }))
            })}} />
        </section>
    );
}
