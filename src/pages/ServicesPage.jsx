import T from "../theme/theme";
import Tag from "../components/Tag";
import useScrollReveal, { useStaggerReveal } from "../hooks/useScrollReveal";

export default function ServicesPage() {
    const headerRef = useScrollReveal({ threshold: 0.05 });
    const gridRef = useStaggerReveal({ staggerDelay: 140 });

    return (
        <div style={{ paddingTop: 108, background: T.bg }}>
            {/* Header */}
            <header ref={headerRef} className="responsive-section-lg reveal" style={{
                background: `radial-gradient(ellipse at 80% 20%, ${T.primary}12, transparent 50%),
                             radial-gradient(ellipse at 20% 80%, ${T.secondary}0D, transparent 50%), ${T.bg}`,
                textAlign: "center", position: "relative", borderBottom: `1px solid ${T.cardBorder}`,
            }}>
                <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <Tag color={T.primary}>Premium Ecosystem</Tag>
                    <h1 className="page-hero__title" style={{
                        fontSize: "clamp(34px, 5vw, 54px)",
                        fontWeight: 700, margin: "24px 0 16px", color: T.text, lineHeight: 1.1,
                        letterSpacing: "-0.03em"
                    }}>
                        Empowering Your <span className="gradient-text">Future</span>
                    </h1>
                    <p style={{ color: T.muted, fontSize: 17, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
                        We provide more than just courses. Our comprehensive ecosystem ensures your success from your first lesson to your dream career placement. Every service is designed to give you an unfair advantage.
                    </p>
                </div>
            </header>

            {/* Services Grid */}
            <section className="responsive-section" style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div ref={gridRef} className="responsive-grid-3">
                    {[
                        { title: "1-on-1 Mentorship", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>, desc: "Personal guidance from industry veterans who have walked the same path. Get customized career advice, code reviews, and weekly progress check-ins tailored to your goals." },
                        { title: "Live Projects", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>, desc: "Work on real-world industry-grade projects that companies actually value. Build a portfolio with 5+ production-level case studies by the time you graduate." },
                        { title: "Lifetime Access", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4z"></path></svg>, desc: "Once you're a Cramy learner, you're always a learner. Get lifetime access to course updates, new modules, and our evolving alumni community resources." },
                        { title: "Placement Cell", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>, desc: "Our dedicated placement cell works with 50+ hiring partners to help you crack interviews. Get mock interviews, resume building, and direct referrals to top-tier companies." },
                        { title: "Global Community", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>, desc: "Network with 10,000+ peers and professionals from across the globe. Engage in hackathons, study groups, and exclusive alumni meetups to expand your professional circle." },
                        { title: "24/7 Support", icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>, desc: "Never get stuck. Our technical support team and community moderators are available around the clock to help you overcome any challenge or doubt." }
                    ].map((s, i) => (
                        <div key={i} className="card-hover reveal-item" style={{
                            background: T.surface, padding: 40, borderRadius: 24,
                            border: `1px solid ${T.cardBorder}`,
                            borderTop: `5px solid ${i % 2 === 0 ? T.primary : T.secondary}`,
                            position: "relative", overflow: "hidden",
                            boxShadow: `0 10px 30px rgba(15, 23, 42, 0.04)`,
                        }}>
                            {/* Icon with glow */}
                            <div style={{
                                width: 64, height: 64, borderRadius: 16,
                                background: `${i % 2 === 0 ? T.primary : T.secondary}12`,
                                border: `1px solid ${i % 2 === 0 ? T.primary : T.secondary}30`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                color: i % 2 === 0 ? T.primary : T.secondary, marginBottom: 28,
                                transition: "all 0.3s",
                            }}>{s.icon}</div>

                            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 14, color: T.text }}>{s.title}</h3>
                            <p style={{ color: T.muted, fontSize: 15, lineHeight: 1.7 }}>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
