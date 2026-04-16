import { useState } from "react";
import T from "../theme/theme";
import Tag from "../components/Tag";
import Btn from "../components/Btn";
import Input from "../components/Input";
import useScrollReveal, { useStaggerReveal } from "../hooks/useScrollReveal";
import { API } from "../config/api";
import {
    SUPPORT_EMAIL,
    SUPPORT_PHONE_DISPLAY,
    SUPPORT_PHONE_TEL,
    WHATSAPP_CHAT_URL,
} from "../config/contact";
import DEFAULT_COURSES from "../data/courses";

const EXPERIENCE_OPTIONS = [
    { value: "", label: "Select experience" },
    { value: "fresher", label: "Fresher / Student" },
    { value: "1-3", label: "1–3 years" },
    { value: "3-5", label: "3–5 years" },
    { value: "5-7", label: "5–7 years" },
    { value: "7+", label: "7+ years" },
];

const courseOptions = [
    { value: "", label: "Select course interest" },
    { value: "not-sure", label: "Not sure — help me choose" },
    ...DEFAULT_COURSES.map((c) => ({ value: String(c.id), label: c.name })),
];

export default function ContactPage() {
    const headerRef = useScrollReveal({ threshold: 0.05 });
    const infoRef = useStaggerReveal({ staggerDelay: 150 });
    const formRef = useScrollReveal();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [workExperience, setWorkExperience] = useState("");
    const [courseInterest, setCourseInterest] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState({ type: null, text: "" });
    const [sending, setSending] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: null, text: "" });
        if (!name.trim() || !email.trim()) {
            setStatus({ type: "err", text: "Please enter your name and email." });
            return;
        }
        const phoneDigits = phone.replace(/\D/g, "");
        if (phoneDigits.length < 10) {
            setStatus({ type: "err", text: "Please enter a valid phone number (at least 10 digits)." });
            return;
        }
        setSending(true);
        try {
            const res = await fetch(`${API}/contact-enquiry`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    phone: phone.trim(),
                    workExperience,
                    courseInterest: courseOptions.find((o) => o.value === courseInterest)?.label || courseInterest,
                    subject: subject.trim(),
                    message: message.trim(),
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) {
                const detail =
                    res.status === 502 || res.status === 503
                        ? "Backend is not running or unreachable. In the project folder run: npm run server"
                        : "";
                throw new Error(data.message || detail || "Something went wrong.");
            }
            setStatus({ type: "ok", text: "Thanks! We’ve received your enquiry and will get back to you shortly." });
            setName("");
            setEmail("");
            setPhone("");
            setWorkExperience("");
            setCourseInterest("");
            setSubject("");
            setMessage("");
        } catch (err) {
            const m = err?.message || "";
            const network =
                m === "Failed to fetch" ||
                m.includes("NetworkError") ||
                m.includes("Load failed");
            setStatus({
                type: "err",
                text: network
                    ? `Cannot reach the API (port 5001). Open a terminal in the project folder and run: npm run server — then try again. You can also email ${SUPPORT_EMAIL}.`
                    : m || `Could not send. Please try again or email ${SUPPORT_EMAIL}`,
            });
        } finally {
            setSending(false);
        }
    };

    const selectStyle = {
        width: "100%",
        padding: "12px 16px",
        background: T.surface,
        border: `1.5px solid ${T.cardBorder}`,
        borderRadius: 10,
        color: T.text,
        fontSize: 14,
        outline: "none",
        fontFamily: "inherit",
        cursor: "pointer",
    };

    return (
        <div style={{ paddingTop: 108, background: T.bg }}>
            <header ref={headerRef} className="responsive-section-lg reveal" style={{
                background: `radial-gradient(ellipse at 80% 20%, ${T.primary}0D, transparent 50%),
                             radial-gradient(ellipse at 20% 80%, ${T.secondary}0D, transparent 50%), ${T.bg}`,
                textAlign: "center", position: "relative"
            }}>
                <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <Tag color={T.primary}>Get In Touch</Tag>
                    <h1 className="page-hero__title" style={{
                        fontSize: "clamp(34px, 5vw, 54px)",
                        fontWeight: 700, margin: "24px 0 16px", color: T.text, lineHeight: 1.1,
                        letterSpacing: "-0.03em"
                    }}>
                        Let's Talk <span className="gradient-text">Excellence</span>
                    </h1>
                    <p style={{ color: T.muted, fontSize: 17, maxWidth: 580, margin: "0 auto", lineHeight: 1.7 }}>
                        Tell us about your background and goals—we’ll recommend the right path and reply within hours on business days.
                    </p>
                </div>
            </header>

            <section style={{ padding: "60px 40px 100px", maxWidth: 1100, margin: "0 auto" }}>
                <div className="responsive-contact-grid">
                    <div ref={infoRef}>
                        <div style={{ display: "grid", gap: 24 }}>
                            {[
                                {
                                    title: "Email (career & admin)",
                                    val: (
                                        <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: T.text, textDecoration: "none", borderBottom: `1px solid ${T.primary}40` }}>
                                            {SUPPORT_EMAIL}
                                        </a>
                                    ),
                                    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>,
                                    color: T.primary,
                                },
                                {
                                    title: "WhatsApp",
                                    val: (
                                        <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" style={{ color: T.text, textDecoration: "none", borderBottom: `1px solid ${T.secondary}40` }}>
                                            Chat on WhatsApp
                                        </a>
                                    ),
                                    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>,
                                    color: T.secondary,
                                },
                                {
                                    title: "Call Us",
                                    val: (
                                        <a href={`tel:${SUPPORT_PHONE_TEL}`} style={{ color: T.text, textDecoration: "none", borderBottom: `1px solid ${T.primary}40` }}>
                                            {SUPPORT_PHONE_DISPLAY}
                                        </a>
                                    ),
                                    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>,
                                    color: T.primary,
                                },
                                { title: "Visit Us", val: "Bangalore, India", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>, color: T.primary }
                            ].map((item, i) => (
                                <div key={i} className="card-hover reveal-item" style={{
                                    padding: 24, background: T.surface, borderRadius: 20, border: `1px solid ${T.cardBorder}`,
                                    display: "flex", gap: 20, alignItems: "center",
                                }}>
                                    <div style={{
                                        width: 50, height: 50, borderRadius: 12, background: `${item.color}15`,
                                        display: "flex", alignItems: "center", justifyContent: "center", color: item.color,
                                        border: `1px solid ${item.color}25`, transition: "all 0.3s",
                                    }}>{item.icon}</div>
                                    <div>
                                        <div style={{ fontSize: 12, color: T.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{item.title}</div>
                                        <div style={{ fontSize: 16, color: T.text, fontWeight: 600, marginTop: 4 }}>{item.val}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{
                            marginTop: 24, padding: 20, borderRadius: 16,
                            background: `${T.primary}08`, border: `1px solid ${T.primary}20`,
                            display: "flex", alignItems: "center", gap: 12,
                        }}>
                            <span style={{ fontSize: 24 }}>⚡</span>
                            <div>
                                <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>Quick Response</div>
                                <div style={{ fontSize: 13, color: T.muted }}>We typically respond within 2 hours during business hours</div>
                            </div>
                        </div>
                    </div>

                    <div ref={formRef} className="reveal" style={{
                        background: T.card, padding: 48, borderRadius: 32, border: `1px solid ${T.cardBorder}`,
                        position: "relative", boxShadow: `0 20px 50px rgba(15, 23, 42, 0.06)`
                    }}>
                        <div className="rainbow-line" style={{
                            position: "absolute", top: 0, left: 30, right: 30, height: 3,
                            borderRadius: "0 0 10px 10px", opacity: 0.8
                        }} />

                        <h3 style={{ fontSize: 24, fontWeight: 700, color: T.text, marginBottom: 8 }}>Career enquiry</h3>
                        <p style={{ color: T.muted, fontSize: 14, marginBottom: 28, lineHeight: 1.6 }}>
                            Share your experience and course interest so our team can prepare before the call.
                        </p>

                        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 20 }}>
                            <div className="responsive-contact-form-row">
                                <Input label="Full name *" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                                <Input label="Email *" placeholder="you@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                            </div>
                            <Input label="Phone *" placeholder="+91 …" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />

                            <div className="responsive-contact-form-row">
                                <div>
                                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.muted, marginBottom: 8, marginLeft: 4 }}>Work experience</label>
                                    <select
                                        value={workExperience}
                                        onChange={(e) => setWorkExperience(e.target.value)}
                                        style={selectStyle}
                                        onFocus={(e) => { e.target.style.borderColor = T.primary; }}
                                        onBlur={(e) => { e.target.style.borderColor = T.cardBorder; }}
                                    >
                                        {EXPERIENCE_OPTIONS.map((o) => (
                                            <option key={o.value || "empty"} value={o.value}>{o.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.muted, marginBottom: 8, marginLeft: 4 }}>Course interest</label>
                                    <select
                                        value={courseInterest}
                                        onChange={(e) => setCourseInterest(e.target.value)}
                                        style={selectStyle}
                                        onFocus={(e) => { e.target.style.borderColor = T.primary; }}
                                        onBlur={(e) => { e.target.style.borderColor = T.cardBorder; }}
                                    >
                                        {courseOptions.map((o) => (
                                            <option key={o.value || "empty"} value={o.value}>{o.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <Input label="Subject" placeholder="e.g. Callback request, syllabus question" value={subject} onChange={(e) => setSubject(e.target.value)} />
                            <div>
                                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.muted, marginBottom: 8, marginLeft: 4 }}>Message</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    style={{
                                        width: "100%", padding: "16px 20px", borderRadius: 16, background: T.bg,
                                        border: `1px solid ${T.cardBorder}`, color: T.text, fontSize: 15,
                                        fontFamily: "inherit", minHeight: 120, outline: "none",
                                        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
                                    }}
                                    onFocus={(e) => { e.target.style.borderColor = T.primary; e.target.style.boxShadow = `0 0 25px ${T.primary}15`; }}
                                    onBlur={(e) => { e.target.style.borderColor = T.cardBorder; e.target.style.boxShadow = "none"; }}
                                    placeholder="Goals, preferred batch timing, or questions…"
                                />
                            </div>

                            {status.text && (
                                <p style={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    color: status.type === "ok" ? T.primary : "#b91c1c",
                                    margin: 0,
                                }}>
                                    {status.text}
                                </p>
                            )}

                            <Btn size="lg" block type="submit" disabled={sending}>
                                {sending ? "Sending…" : "Send enquiry →"}
                            </Btn>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
