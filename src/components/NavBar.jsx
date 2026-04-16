import { useState, useEffect, useRef } from "react";
import T from "../theme/theme";
import Btn from "./Btn";
import Logo from "./Logo";
import { PROGRAM_BUCKETS, PRO_PACKS, coursesForProgramBucket, advancedCourses } from "../data/navMegaMenu";
import { setCoursesNavIntent } from "../utils/coursesNavIntent";
import { DEFAULT_COURSE_IMAGE } from "../utils/ensureCourseImage";

const PROGRESS_H = 3;
const NAV_H = 64;
const SUBNAV_H = 44;
export const NAV_STACK_HEIGHT = PROGRESS_H + NAV_H + SUBNAV_H;

function ChevronDown({ open }) {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.65, transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }}
            aria-hidden
        >
            <polyline points="6 9 12 15 18 9" />
        </svg>
    );
}

function MonitorIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
    );
}

function MegaMenuCourseThumb({ imageUrl }) {
    const [usePlaceholder, setUsePlaceholder] = useState(false);
    const src = imageUrl && String(imageUrl).trim() ? imageUrl : DEFAULT_COURSE_IMAGE;
    if (usePlaceholder) {
        return (
            <div className="mega-menu-course-thumb mega-menu-course-thumb--placeholder">
                <MonitorIcon />
            </div>
        );
    }
    return (
        <img
            className="mega-menu-course-thumb"
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setUsePlaceholder(true)}
        />
    );
}

/** Small gray icons for Programs mega left column (CORIZO-style). */
function BucketIcon({ bucketId }) {
    const c = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: T.muted, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
    if (bucketId === "tech") {
        return <svg {...c}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 9h6M9 13h4" /></svg>;
    }
    if (bucketId === "business") {
        return <svg {...c}><path d="M3 3v18h18" /><path d="M7 16V9M12 16V5M17 16v-5" /></svg>;
    }
    if (bucketId === "design") {
        return <svg {...c}><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></svg>;
    }
    if (bucketId === "engineering") {
        return <svg {...c}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>;
    }
    if (bucketId === "science") {
        return <svg {...c}><path d="M9 3v18M5 7h8M5 17h8M19 7l-4 5 4 5" /></svg>;
    }
    return <svg {...c}><path d="M12 2v4M5 10l3 3M19 10l-3 3M8 21h8M9 17h6" /></svg>;
}

export default function NavBar({ page, setPage, user, onLogout, onOpenCareerEnquiry, courses = [] }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [openMega, setOpenMega] = useState(null);
    const [programsBucket, setProgramsBucket] = useState("tech");
    const [mobileAccordion, setMobileAccordion] = useState(null);

    const shellRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const currentProgress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
            setScrollProgress(currentProgress);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") setOpenMega(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    useEffect(() => {
        if (!openMega) return;
        const onDown = (e) => {
            if (shellRef.current && !shellRef.current.contains(e.target)) setOpenMega(null);
        };
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, [openMega]);

    const navigate = (id) => {
        setPage(id);
        setMobileOpen(false);
        setOpenMega(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goCoursesWithIntent = (intent) => {
        setCoursesNavIntent(intent);
        navigate("courses");
        setOpenMega(null);
    };

    /** Same order as the secondary strip: Courses after Home; Blog after About Us. */
    const drawerPageLinks = [
        { id: "home", label: "Home" },
        { id: "courses", label: "Courses" },
        { id: "services", label: "Services" },
        { id: "about", label: "About Us" },
        { id: "blog", label: "Blog" },
        { id: "contact", label: "Contact" },
    ];

    const bucketCourses = coursesForProgramBucket(programsBucket, courses);
    const advancedList = advancedCourses(courses);
    const proPacksResolved = PRO_PACKS.map((p) => ({
        ...p,
        courses: p.courseIds.map((id) => courses.find((c) => c.id === id)).filter(Boolean),
    }));

    const navGlass = scrolled ? "nav-scrolled" : "nav-transparent";

    return (
        <>
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    height: PROGRESS_H,
                    background: T.gradientPrimary,
                    width: `${scrollProgress}%`,
                    zIndex: 2000,
                    transition: "width 0.1s ease-out",
                }}
            />

            <div
                ref={shellRef}
                style={{
                    position: "fixed",
                    top: PROGRESS_H,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                }}
            >
                <nav
                    className={navGlass}
                    style={{
                        borderBottom: `1px solid ${T.cardBorder}`,
                        padding: "0 clamp(16px, 3vw, 40px)",
                        height: NAV_H,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        position: "relative",
                        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                >
                    <div style={{ flexShrink: 0 }}>
                        <Logo size="sm" onClick={() => navigate("home")} />
                    </div>

                    <div className="hide-on-mobile" style={{ alignItems: "center", gap: 6, flex: 1, justifyContent: "center", position: "relative" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <button
                                type="button"
                                aria-expanded={openMega === "programs"}
                                aria-haspopup="true"
                                onClick={() => setOpenMega(openMega === "programs" ? null : "programs")}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    background: openMega === "programs" ? `${T.secondary}12` : "none",
                                    border: "none",
                                    borderRadius: 10,
                                    padding: "8px 12px",
                                    color: openMega === "programs" ? T.secondary : T.text,
                                    fontSize: 14,
                                    fontWeight: 800,
                                    cursor: "pointer",
                                    opacity: openMega === "programs" ? 1 : 0.85,
                                }}
                            >
                                Programs
                                <ChevronDown open={openMega === "programs"} />
                            </button>

                            <button
                                type="button"
                                aria-expanded={openMega === "advanced"}
                                onClick={() => setOpenMega(openMega === "advanced" ? null : "advanced")}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    background: openMega === "advanced" ? `${T.secondary}12` : "none",
                                    border: "none",
                                    borderRadius: 10,
                                    padding: "8px 12px",
                                    color: openMega === "advanced" ? T.secondary : T.text,
                                    fontSize: 14,
                                    fontWeight: 800,
                                    cursor: "pointer",
                                    opacity: openMega === "advanced" ? 1 : 0.85,
                                }}
                            >
                                Featured programs
                                <ChevronDown open={openMega === "advanced"} />
                            </button>

                            <button
                                type="button"
                                aria-expanded={openMega === "pro"}
                                onClick={() => setOpenMega(openMega === "pro" ? null : "pro")}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    background: openMega === "pro" ? `${T.secondary}12` : "none",
                                    border: "none",
                                    borderRadius: 10,
                                    padding: "8px 12px",
                                    color: openMega === "pro" ? T.secondary : T.text,
                                    fontSize: 14,
                                    fontWeight: 800,
                                    cursor: "pointer",
                                    opacity: openMega === "pro" ? 1 : 0.85,
                                }}
                            >
                                Pro Packs
                                <ChevronDown open={openMega === "pro"} />
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    if (typeof onOpenCareerEnquiry === "function") onOpenCareerEnquiry();
                                    setOpenMega(null);
                                }}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 6,
                                    background: "none",
                                    border: "none",
                                    borderRadius: 10,
                                    padding: "8px 12px",
                                    color: T.text,
                                    fontSize: 14,
                                    fontWeight: 800,
                                    cursor: "pointer",
                                    opacity: 0.85,
                                }}
                            >
                                <span style={{ fontSize: 15 }} aria-hidden>
                                    🎁
                                </span>
                                Refer &amp; Earn
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("about")}
                                className={page === "about" ? "nav-link-active" : ""}
                                style={{
                                    background: "none",
                                    border: "none",
                                    borderRadius: 10,
                                    padding: "8px 12px",
                                    color: page === "about" ? T.primary : T.text,
                                    fontSize: 14,
                                    fontWeight: 800,
                                    cursor: "pointer",
                                    opacity: page === "about" ? 1 : 0.85,
                                    position: "relative",
                                }}
                            >
                                About
                            </button>
                        </div>
                    </div>

                    <div className="hide-on-mobile" style={{ alignItems: "center", gap: 10, flexShrink: 0 }}>
                        {user ? (
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <button
                                    type="button"
                                    onClick={() => navigate(user.role === "admin" ? "admin" : "userDash")}
                                    style={{
                                        background: "none",
                                        border: "none",
                                        color: T.text,
                                        fontSize: 13,
                                        fontWeight: 800,
                                        cursor: "pointer",
                                    }}
                                >
                                    Dashboard
                                </button>
                                <Btn size="sm" variant="outline" onClick={() => { onLogout(); setMobileOpen(false); }} style={{ borderColor: T.secondary, color: T.secondary }}>
                                    Logout
                                </Btn>
                            </div>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    onClick={() => navigate("login")}
                                    style={{
                                        border: "none",
                                        borderRadius: 10,
                                        padding: "9px 18px",
                                        fontSize: 13,
                                        fontWeight: 800,
                                        cursor: "pointer",
                                        background: T.secondary,
                                        color: "#fff",
                                        boxShadow: `0 8px 24px ${T.secondary}40`,
                                    }}
                                >
                                    Login
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate("blog")}
                                    style={{
                                        border: "none",
                                        borderRadius: 10,
                                        padding: "9px 18px",
                                        fontSize: 13,
                                        fontWeight: 800,
                                        cursor: "pointer",
                                        background: page === "blog" ? `${T.secondary}12` : "transparent",
                                        color: page === "blog" ? T.secondary : T.text,
                                    }}
                                >
                                    Blog
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate("contact")}
                                    style={{
                                        border: `1px solid rgba(15,23,42,0.2)`,
                                        borderRadius: 10,
                                        padding: "9px 18px",
                                        fontSize: 13,
                                        fontWeight: 800,
                                        cursor: "pointer",
                                        background: T.card,
                                        color: T.text,
                                    }}
                                >
                                    Contact Us
                                </button>
                            </>
                        )}
                    </div>

                    <button
                        type="button"
                        className="show-on-mobile"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: 8,
                            color: T.text,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        )}
                    </button>
                </nav>

                {/* Secondary link strip — matches public-page quick nav */}
                <div
                    className={`site-subnav ${navGlass}`}
                    style={{
                        height: SUBNAV_H,
                        borderBottom: `1px solid ${T.cardBorder}`,
                        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                >
                    <div className="site-subnav__inner">
                        {drawerPageLinks.map(({ id, label }, idx) => (
                            <span key={id} className="site-subnav__cell">
                                {idx > 0 && <span className="site-subnav__sep" aria-hidden />}
                                <button
                                    type="button"
                                    className={`site-subnav__link${page === id ? " site-subnav__link--active" : ""}`}
                                    onClick={() => navigate(id)}
                                >
                                    {label}
                                </button>
                            </span>
                        ))}
                        {typeof onOpenCareerEnquiry === "function" && (
                            <span className="site-subnav__cell">
                                <span className="site-subnav__sep" aria-hidden />
                                <button
                                    type="button"
                                    className="site-subnav__link"
                                    onClick={() => {
                                        onOpenCareerEnquiry();
                                        setMobileOpen(false);
                                    }}
                                >
                                    Career enquiry
                                </button>
                            </span>
                        )}
                    </div>
                </div>

                {/* Mega menus */}
                {openMega === "programs" && (
                    <div
                        className="hide-on-mobile"
                        style={{
                            position: "absolute",
                            left: "50%",
                            transform: "translateX(-50%)",
                            top: "100%",
                            paddingTop: 8,
                            zIndex: 20,
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                width: "min(720px, calc(100vw - 48px))",
                                maxHeight: "min(420px, 70vh)",
                                background: T.card,
                                borderRadius: 16,
                                border: `1px solid ${T.cardBorder}`,
                                boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12), 0 4px 16px rgba(15, 23, 42, 0.06)",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    width: 210,
                                    flexShrink: 0,
                                    borderRight: `1px solid ${T.cardBorder}`,
                                    background: T.surface,
                                    overflowY: "auto",
                                }}
                            >
                                {PROGRAM_BUCKETS.map((b) => {
                                    const active = programsBucket === b.id;
                                    return (
                                        <button
                                            key={b.id}
                                            type="button"
                                            onMouseEnter={() => setProgramsBucket(b.id)}
                                            onFocus={() => setProgramsBucket(b.id)}
                                            onClick={() => setProgramsBucket(b.id)}
                                            style={{
                                                width: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                gap: 8,
                                                padding: "12px 14px",
                                                border: "none",
                                                background: active ? `${T.secondary}14` : "transparent",
                                                color: active ? T.secondary : T.text,
                                                fontSize: 13,
                                                fontWeight: 800,
                                                cursor: "pointer",
                                                textAlign: "left",
                                                borderLeft: active ? `3px solid ${T.secondary}` : "3px solid transparent",
                                            }}
                                        >
                                            <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                                                <BucketIcon bucketId={b.id} />
                                                {b.label}
                                            </span>
                                            <span style={{ opacity: 0.45, fontSize: 12 }} aria-hidden>
                                                →
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                            <div style={{ flex: 1, padding: "12px 14px", overflowY: "auto" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                                    <span style={{ fontSize: 12, fontWeight: 800, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                                        Courses
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => navigate("courses")}
                                        style={{
                                            background: "none",
                                            border: "none",
                                            color: T.primary,
                                            fontSize: 12,
                                            fontWeight: 800,
                                            cursor: "pointer",
                                        }}
                                    >
                                        View all
                                    </button>
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                    {bucketCourses.length === 0 ? (
                                        <p style={{ color: T.muted, fontSize: 13 }}>No courses in this track yet.</p>
                                    ) : (
                                        bucketCourses.map((c) => (
                                            <button
                                                key={c.id}
                                                type="button"
                                                onClick={() => goCoursesWithIntent({ courseId: c.id })}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 10,
                                                    padding: "10px 12px",
                                                    borderRadius: 10,
                                                    border: "none",
                                                    background: "transparent",
                                                    cursor: "pointer",
                                                    textAlign: "left",
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background = `${T.primary}0D`;
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background = "transparent";
                                                }}
                                            >
                                                <MegaMenuCourseThumb imageUrl={c.image} />
                                                <span style={{ fontSize: 14, fontWeight: 700, color: T.text }}>{c.name}</span>
                                                <span style={{ marginLeft: "auto", fontSize: 12, color: T.muted, fontWeight: 600 }}>{c.duration}</span>
                                            </button>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {openMega === "advanced" && (
                    <div
                        className="hide-on-mobile"
                        style={{
                            position: "absolute",
                            left: "50%",
                            transform: "translateX(-50%)",
                            top: "100%",
                            paddingTop: 8,
                            zIndex: 20,
                        }}
                    >
                        <div
                            style={{
                                width: "min(640px, calc(100vw - 48px))",
                                maxHeight: "min(400px, 70vh)",
                                overflowY: "auto",
                                background: T.card,
                                borderRadius: 16,
                                border: `1px solid ${T.cardBorder}`,
                                boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12), 0 4px 16px rgba(15, 23, 42, 0.06)",
                                padding: 16,
                            }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                                <span style={{ fontSize: 15, fontWeight: 800, color: T.text }}>Featured programs</span>
                                <button
                                    type="button"
                                    onClick={() => navigate("courses")}
                                    style={{
                                        background: "none",
                                        border: "none",
                                        color: T.primary,
                                        fontSize: 13,
                                        fontWeight: 800,
                                        cursor: "pointer",
                                    }}
                                >
                                    View full catalog
                                </button>
                            </div>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: 10,
                                }}
                            >
                                {advancedList.map((c) => (
                                    <button
                                        key={c.id}
                                        type="button"
                                        onClick={() => goCoursesWithIntent({ courseId: c.id })}
                                        style={{
                                            display: "flex",
                                            gap: 12,
                                            alignItems: "center",
                                            padding: 10,
                                            borderRadius: 12,
                                            border: `1px solid ${T.cardBorder}`,
                                            background: T.surface,
                                            cursor: "pointer",
                                            textAlign: "left",
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 56,
                                                height: 40,
                                                borderRadius: 8,
                                                overflow: "hidden",
                                                flexShrink: 0,
                                                background: "#0f172a",
                                            }}
                                        >
                                            {c.image ? (
                                                <img src={c.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                            ) : null}
                                        </div>
                                        <div style={{ minWidth: 0 }}>
                                            <div style={{ fontSize: 13, fontWeight: 800, color: T.text, lineHeight: 1.3 }}>{c.name}</div>
                                            <div style={{ fontSize: 11, color: T.muted, fontWeight: 600, marginTop: 4 }}>
                                                {c.duration}
                                                <span
                                                    style={{
                                                        marginLeft: 8,
                                                        padding: "2px 6px",
                                                        borderRadius: 6,
                                                        border: `1px solid ${T.secondary}55`,
                                                        color: T.secondary,
                                                        fontWeight: 800,
                                                    }}
                                                >
                                                    Certificate
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {openMega === "pro" && (
                    <div
                        className="hide-on-mobile"
                        style={{
                            position: "absolute",
                            right: 24,
                            top: "100%",
                            paddingTop: 8,
                            zIndex: 20,
                        }}
                    >
                        <div
                            style={{
                                width: 380,
                                background: T.card,
                                borderRadius: 16,
                                border: `1px solid ${T.cardBorder}`,
                                boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12), 0 4px 16px rgba(15, 23, 42, 0.06)",
                                padding: 16,
                            }}
                        >
                            <div style={{ fontSize: 15, fontWeight: 800, color: T.text, marginBottom: 12 }}>Pro Packs</div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                {proPacksResolved.map((pack) => (
                                    <button
                                        key={pack.id}
                                        type="button"
                                        onClick={() => {
                                            const first = pack.courses[0];
                                            if (first) goCoursesWithIntent({ courseId: first.id });
                                        }}
                                        style={{
                                            padding: 14,
                                            borderRadius: 12,
                                            border: `1px solid ${T.cardBorder}`,
                                            background: T.surface,
                                            cursor: "pointer",
                                            textAlign: "left",
                                        }}
                                    >
                                        <div style={{ fontSize: 14, fontWeight: 800, color: T.text }}>{pack.title}</div>
                                        <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{pack.subtitle}</div>
                                        <div style={{ fontSize: 11, color: T.primary, fontWeight: 800, marginTop: 8 }}>
                                            Open track →
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {mobileOpen && (
                <div
                    className="mobile-drawer"
                    style={{
                        position: "fixed",
                        top: NAV_STACK_HEIGHT,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 999,
                        background: "rgba(255, 255, 255, 0.98)",
                        backdropFilter: "blur(20px)",
                        display: "flex",
                        flexDirection: "column",
                        padding: "20px 20px",
                        gap: 0,
                        overflowY: "auto",
                    }}
                >
                    {drawerPageLinks.map(({ id, label }) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => navigate(id)}
                            style={{
                                background: page === id ? `${T.primary}10` : "none",
                                border: "none",
                                color: page === id ? T.primary : T.text,
                                fontSize: 17,
                                fontWeight: 800,
                                cursor: "pointer",
                                padding: "14px 16px",
                                borderRadius: 14,
                                textAlign: "left",
                                borderLeft: page === id ? `3px solid ${T.primary}` : "3px solid transparent",
                            }}
                        >
                            {label}
                        </button>
                    ))}

                    <div style={{ height: 1, background: T.cardBorder, margin: "12px 0" }} />

                    <button
                        type="button"
                        onClick={() => setMobileAccordion(mobileAccordion === "programs" ? null : "programs")}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            width: "100%",
                            background: "none",
                            border: "none",
                            padding: "14px 16px",
                            fontSize: 17,
                            fontWeight: 800,
                            color: T.text,
                            cursor: "pointer",
                            textAlign: "left",
                        }}
                    >
                        Programs
                        <ChevronDown open={mobileAccordion === "programs"} />
                    </button>
                    {mobileAccordion === "programs" && (
                        <div style={{ padding: "0 8px 12px 20px" }}>
                            {PROGRAM_BUCKETS.map((b) => (
                                <div key={b.id} style={{ marginBottom: 10 }}>
                                    <div style={{ fontSize: 12, fontWeight: 800, color: T.muted, marginBottom: 6 }}>{b.label}</div>
                                    {coursesForProgramBucket(b.id, courses).map((c) => (
                                        <button
                                            key={c.id}
                                            type="button"
                                            onClick={() => goCoursesWithIntent({ courseId: c.id })}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 12,
                                                width: "100%",
                                                textAlign: "left",
                                                padding: "10px 12px",
                                                border: "none",
                                                background: `${T.surface}`,
                                                borderRadius: 10,
                                                marginBottom: 6,
                                                fontSize: 14,
                                                fontWeight: 700,
                                                color: T.text,
                                                cursor: "pointer",
                                            }}
                                        >
                                            <MegaMenuCourseThumb imageUrl={c.image} />
                                            <span style={{ flex: 1, minWidth: 0 }}>{c.name}</span>
                                        </button>
                                    ))}
                                </div>
                            ))}
                            <Btn size="sm" onClick={() => navigate("courses")} style={{ width: "100%" }}>
                                All courses
                            </Btn>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={() => navigate("courses")}
                        style={{
                            background: "none",
                            border: "none",
                            padding: "14px 16px",
                            fontSize: 17,
                            fontWeight: 800,
                            color: T.text,
                            cursor: "pointer",
                            textAlign: "left",
                        }}
                    >
                        Featured programs
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("courses")}
                        style={{
                            background: "none",
                            border: "none",
                            padding: "14px 16px",
                            fontSize: 17,
                            fontWeight: 800,
                            color: T.text,
                            cursor: "pointer",
                            textAlign: "left",
                        }}
                    >
                        Pro Packs
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            if (typeof onOpenCareerEnquiry === "function") onOpenCareerEnquiry();
                            setMobileOpen(false);
                        }}
                        style={{
                            background: "none",
                            border: "none",
                            padding: "14px 16px",
                            fontSize: 17,
                            fontWeight: 800,
                            color: T.text,
                            cursor: "pointer",
                            textAlign: "left",
                        }}
                    >
                        Refer &amp; Earn
                    </button>

                    {typeof onOpenCareerEnquiry === "function" && (
                        <div style={{ padding: "8px 16px 0" }}>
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
                            <button
                                type="button"
                                onClick={() => navigate(user.role === "admin" ? "admin" : "userDash")}
                                style={{
                                    background: "none",
                                    border: "none",
                                    color: T.text,
                                    fontSize: 17,
                                    fontWeight: 800,
                                    cursor: "pointer",
                                    padding: "14px 16px",
                                    borderRadius: 14,
                                    textAlign: "left",
                                }}
                            >
                                Dashboard
                            </button>
                            <div style={{ padding: "12px 16px" }}>
                                <Btn
                                    variant="outline"
                                    onClick={() => {
                                        onLogout();
                                        setMobileOpen(false);
                                    }}
                                    style={{ borderColor: T.secondary, color: T.secondary, width: "100%" }}
                                >
                                    Logout
                                </Btn>
                            </div>
                        </>
                    ) : (
                        <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                            <Btn onClick={() => navigate("login")} style={{ width: "100%" }}>
                                Login
                            </Btn>
                            <Btn variant="outline" onClick={() => navigate("contact")} style={{ width: "100%" }}>
                                Contact Us
                            </Btn>
                        </div>
                    )}
                </div>
            )}
        </>
    );
}
