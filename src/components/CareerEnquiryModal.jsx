import { useState } from "react";
import T from "../theme/theme";
import Btn from "./Btn";
import Input from "./Input";
import Logo from "./Logo";
import { API } from "../config/api";
import { SUPPORT_EMAIL } from "../config/contact";
import DEFAULT_COURSES from "../data/courses";

const SESSION_KEY = "cramy_career_modal_ok";

export function markCareerModalSeen() {
    try {
        sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
        /* ignore */
    }
}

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

/**
 * Compact career enquiry — same API as Contact page. Shown once per session on visit (see App.jsx).
 */
export default function CareerEnquiryModal({ open, onClose }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [workExperience, setWorkExperience] = useState("");
    const [courseInterest, setCourseInterest] = useState("22");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState({ type: null, text: "" });
    const [sending, setSending] = useState(false);

    if (!open) return null;

    const selectStyle = {
        width: "100%",
        padding: "12px 14px",
        background: T.surface,
        border: `1.5px solid ${T.cardBorder}`,
        borderRadius: 10,
        color: T.text,
        fontSize: 14,
        outline: "none",
        fontFamily: "inherit",
        cursor: "pointer",
    };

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
                    subject: "Website visit — career enquiry",
                    message: message.trim() || "Enquiry from welcome popup.",
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) {
                throw new Error(data.message || "Something went wrong.");
            }
            markCareerModalSeen();
            onClose();
        } catch (err) {
            setStatus({
                type: "err",
                text: err.message || `Could not send. Email us at ${SUPPORT_EMAIL}`,
            });
        } finally {
            setSending(false);
        }
    };

    const dismiss = () => {
        markCareerModalSeen();
        onClose();
    };

    return (
        <aside
                className="career-enquiry-panel"
                role="dialog"
                aria-modal="false"
                aria-labelledby="career-enquiry-title"
                style={{
                    background: T.card,
                    borderLeft: `1px solid ${T.cardBorder}`,
                }}
            >
                <div
                    className="career-enquiry-panel__accent"
                    aria-hidden
                    style={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        width: 4,
                        height: "100%",
                        background: `linear-gradient(180deg, ${T.primary}, ${T.secondary})`,
                        borderRadius: "4px 0 0 4px",
                    }}
                />
                <button
                    type="button"
                    onClick={dismiss}
                    aria-label="Close"
                    style={{
                        position: "absolute",
                        top: 14,
                        right: 14,
                        left: "auto",
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        border: `1px solid ${T.cardBorder}`,
                        background: T.bg,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: T.muted,
                        zIndex: 2,
                    }}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <div className="career-enquiry-panel__inner" style={{ padding: "24px 22px 24px 24px" }}>
                    <div style={{ marginBottom: 20, paddingTop: 4 }}>
                        <Logo size="md" />
                    </div>
                    <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: T.primary, marginBottom: 8 }}>
                        Welcome to Cramy
                    </p>
                    <h2 id="career-enquiry-title" style={{ fontSize: 22, fontWeight: 800, color: T.text, margin: "0 0 8px", lineHeight: 1.2 }}>
                        Career enquiry
                    </h2>
                    <p style={{ fontSize: 14, color: T.muted, marginBottom: 22, lineHeight: 1.55 }}>
                        Tell us how we can help — we’ll reach out shortly. You can also use{" "}
                        <strong style={{ color: T.text }}>WhatsApp</strong> for instant chat.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
                        <Input label="Full name *" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                        <Input label="Email *" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <Input label="Phone *" type="tel" placeholder="+91 …" value={phone} onChange={(e) => setPhone(e.target.value)} required />

                        <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.muted, marginBottom: 8 }}>Work experience</label>
                            <select
                                value={workExperience}
                                onChange={(e) => setWorkExperience(e.target.value)}
                                style={selectStyle}
                            >
                                {EXPERIENCE_OPTIONS.map((o) => (
                                    <option key={o.value || "e"} value={o.value}>
                                        {o.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.muted, marginBottom: 8 }}>Course interest</label>
                            <select
                                value={courseInterest}
                                onChange={(e) => setCourseInterest(e.target.value)}
                                style={selectStyle}
                            >
                                {courseOptions.map((o) => (
                                    <option key={o.value || "c"} value={o.value}>
                                        {o.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.muted, marginBottom: 8 }}>Message (optional)</label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                rows={3}
                                placeholder="Goals, preferred timing…"
                                style={{
                                    width: "100%",
                                    padding: "12px 14px",
                                    borderRadius: 12,
                                    border: `1px solid ${T.cardBorder}`,
                                    background: T.bg,
                                    color: T.text,
                                    fontSize: 14,
                                    fontFamily: "inherit",
                                    resize: "vertical",
                                }}
                            />
                        </div>

                        {status.type === "err" && (
                            <p style={{ fontSize: 13, fontWeight: 600, color: "#b91c1c", margin: 0 }}>{status.text}</p>
                        )}

                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
                            <Btn size="md" block type="submit" disabled={sending}>
                                {sending ? "Sending…" : "Submit enquiry"}
                            </Btn>
                            <Btn size="md" variant="ghost" type="button" onClick={dismiss}>
                                Maybe later
                            </Btn>
                        </div>
                    </form>
                </div>
            </aside>
    );
}
