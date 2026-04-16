import T from "../theme/theme";
import Tag from "../components/Tag";
import AnimatedCounter from "../components/AnimatedCounter";
import useScrollReveal, { useStaggerReveal } from "../hooks/useScrollReveal";

export default function AboutPage() {
    const storyRef = useScrollReveal();
    const valuesRef = useStaggerReveal({ staggerDelay: 180 });
    const founderRef = useScrollReveal();
    const timelineRef = useStaggerReveal({ staggerDelay: 200 });

    return (
        <div style={{ paddingTop: 108, background: T.bg }}>
            {/* Story Section */}
            <section className="responsive-section-lg" style={{
                background: `radial-gradient(ellipse at 80% 20%, ${T.secondary}0D, transparent 50%),
                             radial-gradient(ellipse at 20% 80%, ${T.primary}0D, transparent 50%), ${T.bg}`,
                borderBottom: `1px solid ${T.cardBorder}`,
            }}>
                <div ref={storyRef} className="responsive-grid-2-equal reveal" style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <div>
                        <Tag color={T.primary}>Our Story</Tag>
                        <h1 className="page-hero__title" style={{ fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 700, color: T.text, margin: "20px 0", letterSpacing: "-0.03em" }}>
                            Democratizing <span className="gradient-text">Premium</span> Education.
                        </h1>
                        <p style={{ color: T.muted, fontSize: 17, lineHeight: 1.8, marginBottom: 20 }}>
                            Cramy started with a bold vision: to bridge the widening gap between academic learning and real-world industry demands. Founded by Gokul, a passionate educator and technologist, we've grown into a thriving community of over 10,000 ambitious learners across India.
                        </p>
                        <p style={{ color: T.muted, fontSize: 17, lineHeight: 1.8, marginBottom: 24 }}>
                            Our mission is simple yet powerful — provide high-quality, practical, and affordable education that leads to real career outcomes. We don't just teach theory; we build professionals ready to lead in the tech industry.
                        </p>
                        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
                            <div>
                                <div className="font-heading" style={{ fontSize: 28, fontWeight: 800, color: T.primary }}>
                                    <AnimatedCounter end={10000} suffix="+" duration={2500} />
                                </div>
                                <div style={{ fontSize: 12, color: T.muted, textTransform: "uppercase", letterSpacing: 1, marginTop: 4 }}>Learners Worldwide</div>
                            </div>
                            <div>
                                <div className="font-heading" style={{ fontSize: 28, fontWeight: 800, color: T.secondary }}>
                                    <AnimatedCounter end={22} suffix="+" duration={1500} />
                                </div>
                                <div style={{ fontSize: 12, color: T.muted, textTransform: "uppercase", letterSpacing: 1, marginTop: 4 }}>Premium Courses</div>
                            </div>
                            <div>
                                <div className="font-heading" style={{ fontSize: 28, fontWeight: 800, color: T.primary }}>
                                    <AnimatedCounter end={150} suffix="+" duration={2000} />
                                </div>
                                <div style={{ fontSize: 12, color: T.muted, textTransform: "uppercase", letterSpacing: 1, marginTop: 4 }}>Expert Mentors</div>
                            </div>
                        </div>
                    </div>
                    <div style={{ position: "relative" }}>
                        <div className="img-hover-zoom" style={{
                            width: "100%", aspectRatio: "4/3", borderRadius: 32,
                            background: `linear-gradient(45deg, ${T.primary}08, ${T.secondary}08)`,
                            border: `1px solid ${T.cardBorder}`, overflow: "hidden",
                            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                            boxShadow: `0 20px 40px rgba(15, 23, 42, 0.05)`, padding: 40, gap: 30
                        }}>
                            <img src="/assets/logo.png" alt="Cramy — India's Leading Premium EdTech Academy Logo" loading="lazy" style={{ width: 140, height: "auto", filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.05))" }} />
                            <div style={{ width: "100%", height: 1, background: `linear-gradient(to right, transparent, ${T.cardBorder}, transparent)` }} />
                            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                                <div style={{ width: 80, height: 80, borderRadius: "50%", border: `3px solid ${T.primary}`, padding: 3 }}>
                                    <img src="/assets/ceo.jpg" alt="Gokul - Founder of Cramy EdTech Platform" loading="lazy" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                                </div>
                                <div>
                                    <div className="font-heading" style={{ fontSize: 20, fontWeight: 700, color: T.text }}>Gokul</div>
                                    <div style={{ fontSize: 13, color: T.primary, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1 }}>Founder & CEO</div>
                                </div>
                            </div>
                        </div>
                        <div className="hero-orb" style={{ top: -30, right: -30, width: 100, height: 100, background: T.primary, opacity: 0.05, filter: "blur(40px)" }} />
                        <div className="hero-orb" style={{ bottom: -20, left: -20, width: 120, height: 120, background: T.secondary, opacity: 0.05, filter: "blur(40px)" }} />
                    </div>
                </div>
            </section>

            {/* Journey / Timeline Section */}
            <section className="responsive-section-lg" style={{ maxWidth: 800, margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: 60 }}>
                    <Tag color={T.primary}>Our Journey</Tag>
                    <h2 className="section-title" style={{ fontSize: 36, marginTop: 16 }}>
                        Milestones That <span className="gradient-text">Shaped Us</span>
                    </h2>
                </div>
                <div ref={timelineRef} style={{ position: "relative", paddingLeft: 40 }}>
                    {/* Timeline line */}
                    <div style={{ position: "absolute", left: 15, top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom, ${T.primary}, ${T.secondary})`, borderRadius: 2 }} />
                    {[
                        { year: "2024", title: "The Spark", text: "Cramy was founded with a vision to make quality tech education accessible to every ambitious learner in India." },
                        { year: "2024", title: "1,000 Learners", text: "Reached our first milestone of 1,000 enrolled students with a 95% course completion rate and growing community." },
                        { year: "2025", title: "Industry Partnerships", text: "Partnered with 50+ companies for direct campus placements and real-world project collaborations for our students." },
                        { year: "2026", title: "10,000+ Strong", text: "Crossed 10,000 learners with a 98% placement success rate and expanded to 22+ premium courses across multiple domains." },
                    ].map((m, i) => (
                        <div key={i} className="reveal-item" style={{
                            position: "relative", marginBottom: 40, paddingLeft: 32,
                        }}>
                            {/* Dot */}
                            <div style={{
                                position: "absolute", left: -33, top: 4,
                                width: 16, height: 16, borderRadius: "50%",
                                background: i % 2 === 0 ? T.primary : T.secondary,
                                border: `3px solid ${T.bg}`,
                                boxShadow: `0 0 12px ${i % 2 === 0 ? T.primary : T.secondary}40`,
                            }} />
                            <div style={{
                                fontSize: 13, fontWeight: 800, color: T.primary,
                                textTransform: "uppercase", letterSpacing: 1, marginBottom: 6,
                            }}>{m.year}</div>
                            <h3 style={{ fontSize: 20, fontWeight: 700, color: T.text, marginBottom: 8 }}>{m.title}</h3>
                            <p style={{ color: T.muted, lineHeight: 1.7, fontSize: 15 }}>{m.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Values Section */}
            <section className="responsive-section-lg" style={{ maxWidth: 1100, margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: 60 }}>
                    <Tag color={T.secondary}>Core Values</Tag>
                    <h2 className="section-title" style={{ fontSize: 36, marginTop: 16 }}>Built on <span className="gradient-text">Excellence</span></h2>
                </div>
                <div ref={valuesRef} className="responsive-grid-3">
                    {[
                        { title: "Student First", icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"></path><path d="M11 3L8 9l3 12 3-12-3-6z"></path><path d="M2 9h20"></path></svg>, desc: "Every decision we make is guided by what's best for our learners' long-term career growth and success." },
                        { title: "Continuous Innovation", icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21 12 17.27 5.82 21 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>, desc: "The tech world moves fast; our curriculum moves faster. Weekly updates ensure you always learn what matters now." },
                        { title: "Radical Transparency", icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"></path><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path></svg>, desc: "No hidden agendas. We're fully transparent about outcomes, pricing, methods, and our placement support network." }
                    ].map((v, i) => (
                        <div key={i} className="card-hover reveal-item" style={{
                            padding: 40, background: T.card, borderRadius: 24, border: `1px solid ${T.cardBorder}`,
                            textAlign: "center", boxShadow: `0 10px 30px rgba(15, 23, 42, 0.03)`
                        }}>
                            <div style={{ color: T.primary, marginBottom: 24, display: "flex", justifyContent: "center" }}>{v.icon}</div>
                            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12, color: T.text }}>{v.title}</h3>
                            <p style={{ color: T.muted, lineHeight: 1.7 }}>{v.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team/Founder Focus */}
            <section ref={founderRef} className="responsive-section-lg reveal" style={{ background: T.surface, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, opacity: 0.1, background: `radial-gradient(circle at 10% 90%, ${T.primary}, transparent 40%)` }} />
                <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
                    <div style={{
                        width: 180, height: 180, borderRadius: "50%",
                        background: T.gradientPrimary, margin: "0 auto 32px", padding: 4,
                        boxShadow: `0 20px 40px ${T.primary}20`
                    }}>
                        <img
                            src="/assets/ceo.jpg"
                            alt="Gokul - CEO of Cramy, dedicated to student success"
                            loading="lazy"
                            style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", border: `4px solid ${T.surface}` }}
                        />
                    </div>
                    <h3 style={{ fontSize: 32, fontWeight: 700, color: T.text, marginBottom: 12 }}>Gokul</h3>
                    <p style={{ color: T.primary, fontWeight: 800, textTransform: "uppercase", letterSpacing: 3, fontSize: 14, marginBottom: 24 }}>Founder & CEO</p>
                    <div style={{ maxWidth: 650, margin: "0 auto" }}>
                        <p style={{ color: T.text, fontSize: 20, fontStyle: "italic", lineHeight: 1.8, opacity: 0.9 }}>
                            "Our goal is not just to build a platform, but to create a legacy of empowered individuals who shape the future of technology and drive innovation across the globe."
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
