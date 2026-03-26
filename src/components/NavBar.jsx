import { useState, useEffect } from "react";
import T from "../theme/theme";
import Btn from "./Btn";
import Logo from "./Logo";

export default function NavBar({ page, setPage, user, onLogout, onOpenCareerEnquiry }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentProgress = (window.scrollY / totalScroll) * 100;
            setScrollProgress(currentProgress);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { id: "home", label: "Home" },
        { id: "courses", label: "Courses" },
        { id: "services", label: "Services" },
        { id: "about", label: "About Us" },
        { id: "contact", label: "Contact" },
    ];

    const navigate = (id) => {
        setPage(id);
        setMobileOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            {/* Scroll Progress Bar */}
            <div style={{
                position: "fixed", top: 0, left: 0, height: 3,
                background: T.gradientPrimary,
                width: `${scrollProgress}%`,
                zIndex: 2000, transition: "width 0.1s ease-out"
            }} />

            <nav
                className={scrolled ? "nav-scrolled" : "nav-transparent"}
                style={{
                    position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
                    borderBottom: `1px solid ${T.cardBorder}`,
                    padding: "0 40px",
                    height: 64,
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
            >
                <Logo size="sm" onClick={() => navigate("home")} />

                {/* Desktop Links */}
                <div className="hide-on-mobile" style={{ alignItems: "center", gap: 32 }}>
                    {navItems.map(({ id, label }) => (
                        <button
                            key={id}
                            onClick={() => navigate(id)}
                            className={page === id ? "nav-link-active" : ""}
                            style={{
                                background: "none", border: "none",
                                color: page === id ? T.primary : T.text,
                                fontSize: 14, fontWeight: 800, cursor: "pointer",
                                transition: "all 0.25s",
                                opacity: page === id ? 1 : 0.7,
                                position: "relative", padding: "4px 0",
                            }}
                            onMouseEnter={e => { e.target.style.color = T.primary; e.target.style.opacity = 1; }}
                            onMouseLeave={e => { if (page !== id) { e.target.style.color = T.text; e.target.style.opacity = 0.7; } }}
                        >{label}</button>
                    ))}

                    {typeof onOpenCareerEnquiry === "function" && (
                        <Btn
                            size="sm"
                            variant="outline"
                            onClick={() => {
                                onOpenCareerEnquiry();
                                setMobileOpen(false);
                            }}
                            style={{ borderColor: T.primary, color: T.primary }}
                        >
                            Career enquiry
                        </Btn>
                    )}

                    {user ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 20, borderLeft: `1px solid ${T.cardBorder}`, paddingLeft: 20 }}>
                            <button onClick={() => navigate(user.role === "admin" ? "admin" : "userDash")} style={{
                                background: "none", border: "none", color: T.text, fontSize: 14, fontWeight: 800, cursor: "pointer", opacity: 0.9
                            }} onMouseEnter={e => e.target.style.color = T.primary} onMouseLeave={e => e.target.style.color = T.text}>
                                Dashboard
                            </button>
                            <Btn size="sm" variant="outline" onClick={() => { onLogout(); setMobileOpen(false); }} style={{ borderColor: T.secondary, color: T.secondary }}>Logout</Btn>
                        </div>
                    ) : (
                        <Btn size="sm" onClick={() => navigate("login")}>Join Academy</Btn>
                    )}
                </div>

                {/* Hamburger Button (Mobile) */}
                <button
                    className="show-on-mobile"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    style={{
                        background: "none", border: "none", cursor: "pointer",
                        padding: 8, color: T.text, alignItems: "center", justifyContent: "center",
                    }}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div className="mobile-drawer" style={{
                    position: "fixed", top: 64, left: 0, right: 0, bottom: 0,
                    zIndex: 999, background: "rgba(255, 255, 255, 0.98)",
                    backdropFilter: "blur(20px)",
                    display: "flex", flexDirection: "column",
                    padding: "24px 24px", gap: 0,
                    overflowY: "auto",
                }}>
                    {navItems.map(({ id, label }) => (
                        <button
                            key={id}
                            onClick={() => navigate(id)}
                            style={{
                                background: page === id ? `${T.primary}10` : "none",
                                border: "none",
                                color: page === id ? T.primary : T.text,
                                fontSize: 18, fontWeight: 800, cursor: "pointer",
                                padding: "16px 20px", borderRadius: 14,
                                textAlign: "left", transition: "all 0.2s",
                                borderLeft: page === id ? `3px solid ${T.primary}` : "3px solid transparent",
                            }}
                        >{label}</button>
                    ))}

                    {typeof onOpenCareerEnquiry === "function" && (
                        <div style={{ padding: "8px 20px 0" }}>
                            <Btn
                                variant="outline"
                                onClick={() => {
                                    onOpenCareerEnquiry();
                                    setMobileOpen(false);
                                }}
                                style={{ width: "100%", borderColor: T.primary, color: T.primary }}
                            >
                                Career enquiry
                            </Btn>
                        </div>
                    )}

                    <div style={{ height: 1, background: T.cardBorder, margin: "16px 0" }} />

                    {user ? (
                        <>
                            <button onClick={() => navigate(user.role === "admin" ? "admin" : "userDash")} style={{
                                background: "none", border: "none", color: T.text,
                                fontSize: 18, fontWeight: 800, cursor: "pointer",
                                padding: "16px 20px", borderRadius: 14, textAlign: "left",
                                borderLeft: "3px solid transparent",
                            }}>
                                Dashboard
                            </button>
                            <div style={{ padding: "12px 20px" }}>
                                <Btn variant="outline" onClick={() => { onLogout(); setMobileOpen(false); }}
                                    style={{ borderColor: T.secondary, color: T.secondary, width: "100%" }}>
                                    Logout
                                </Btn>
                            </div>
                        </>
                    ) : (
                        <div style={{ padding: "12px 20px" }}>
                            <Btn onClick={() => navigate("login")} style={{ width: "100%" }}>Join Academy</Btn>
                        </div>
                    )}
                </div>
            )}
        </>
    );
}
