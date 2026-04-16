import T from "../theme/theme";
import Logo from "./Logo";
import useScrollReveal from "../hooks/useScrollReveal";
import {
    SUPPORT_EMAIL,
    SUPPORT_PHONE_DISPLAY,
    SUPPORT_PHONE_TEL,
    WHATSAPP_CHAT_URL,
} from "../config/contact";

export default function Footer({ setPage }) {
    const footerRef = useScrollReveal({ threshold: 0.05 });

    return (
        <footer ref={footerRef} className="reveal site-footer footer-premium" style={{
            position: "relative", overflow: "hidden"
        }}>
            {/* Rainbow line top */}
            <div className="rainbow-line" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, opacity: 0.8 }} />

            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                {/* Newsletter CTA */}
                <div className="footer-newsletter footer-newsletter--premium" style={{
                    marginBottom: 60,
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    flexWrap: "wrap", gap: 24,
                }}>
                    <div style={{ maxWidth: 400 }}>
                        <h3 style={{ fontSize: 22, fontWeight: 700, color: T.text, marginBottom: 6 }}>
                            Stay Ahead of the Curve
                        </h3>
                        <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.6 }}>
                            Get the latest course updates, tech insights, and exclusive offers delivered to your inbox.
                        </p>
                    </div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                        <input
                            placeholder="Enter your email"
                            style={{
                                padding: "12px 20px", borderRadius: 12, background: T.bg,
                                border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 14,
                                outline: "none", minWidth: 220, transition: "all 0.3s",
                            }}
                            onFocus={e => { e.target.style.borderColor = T.primary; e.target.style.boxShadow = `0 0 15px ${T.primary}15`; }}
                            onBlur={e => { e.target.style.borderColor = T.cardBorder; e.target.style.boxShadow = "none"; }}
                        />
                        <button style={{
                            padding: "12px 24px", borderRadius: 12, background: T.gradientPrimary,
                            color: "#fff", border: "none", fontWeight: 700, fontSize: 14, cursor: "pointer",
                            transition: "all 0.2s", boxShadow: `0 4px 14px ${T.primary}40`,
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${T.primary}50`; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 4px 14px ${T.primary}40`; }}
                        >
                            Subscribe
                        </button>
                    </div>
                </div>

                <div className="responsive-footer-grid">
                    <div>
                        <Logo size="md" style={{ marginBottom: 20 }} onClick={() => setPage("home")} />
                        <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.8, maxWidth: 300 }}>
                            India's premium EdTech platform bridging the gap between talent and global opportunities. Join 10,000+ learners building their dream careers.
                        </p>
                    </div>
                    {[
                        { title: "Explore", links: [["Home", "home"], ["Courses", "courses"], ["Services", "services"], ["About Us", "about"], ["Blog", "blog"], ["Contact", "contact"]] },
                        { title: "Learners", links: [["Sign in", "login"]] },
                    ].map((col, i) => (
                        <div key={i}>
                            <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 24, color: T.text }}>{col.title}</h4>
                            <div style={{ display: "grid", gap: 12 }}>
                                {col.links.map(([label, id]) => (
                                    <button key={id} onClick={() => { setPage(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{
                                        display: "block", background: "none", border: "none", color: T.muted,
                                        fontSize: 14, cursor: "pointer", transition: "all 0.2s",
                                        textAlign: "left", padding: 0, fontWeight: 500,
                                    }}
                                        onMouseEnter={e => { e.target.style.color = T.primary; e.target.style.transform = "translateX(4px)"; }}
                                        onMouseLeave={e => { e.target.style.color = T.muted; e.target.style.transform = "translateX(0)"; }}
                                    >{label}</button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <address style={{ fontStyle: "normal" }}>
                        <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 24, color: T.text }}>Contact Us</h4>
                        <div style={{ display: "grid", gap: 16 }}>
                            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                                <div style={{ color: T.primary, display: "flex" }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                </div>
                                <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: T.muted, textDecoration: "none", fontSize: 14, transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = T.primary} onMouseLeave={e => e.target.style.color = T.muted}>{SUPPORT_EMAIL}</a>
                            </div>
                            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                                <div style={{ color: T.primary, display: "flex" }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                </div>
                                <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" style={{ color: T.muted, fontSize: 14, textDecoration: "none" }}>WhatsApp</a>
                            </div>
                            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                                <div style={{ color: T.primary, display: "flex" }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                </div>
                                <a href={`tel:${SUPPORT_PHONE_TEL}`} style={{ color: T.muted, fontSize: 14, textDecoration: "none" }}>{SUPPORT_PHONE_DISPLAY}</a>
                            </div>
                            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                                {["Linked", "Insta", "X"].map((s, i) => (
                                    <div key={i} style={{
                                        width: 36, height: 36, borderRadius: 10, background: `${T.primary}10`,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 18, cursor: "pointer", border: `1px solid ${T.primary}20`,
                                        color: T.primary, transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = T.primary; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = `${T.primary}10`; e.currentTarget.style.color = T.primary; e.currentTarget.style.transform = ""; }}
                                    >
                                        {i === 0 ? "in" : i === 1 ? "ig" : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" /></svg>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </address>
                </div>
                <div className="responsive-bottom-bar" style={{
                    borderTop: `1px solid ${T.cardBorder}`, paddingTop: 30,
                    fontSize: 13, color: T.muted,
                }}>
                    <span>© 2026 Cramy • India's Premium Skill Academy • Built for Excellence</span>
                    <div style={{ display: "flex", gap: 20 }}>
                        <span>Founder: <strong>Gokul</strong></span>
                        <span style={{ opacity: 0.5 }}>|</span>
                        <span style={{ cursor: "pointer" }} onMouseEnter={e => e.target.style.color = T.primary} onMouseLeave={e => e.target.style.color = T.muted}>Privacy Policy</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
