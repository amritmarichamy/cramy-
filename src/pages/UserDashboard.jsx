import { useState, useEffect } from "react";
import T from "../theme/theme";
import CourseDetailModal from "../components/CourseDetailModal";
import CourseCard from "../components/CourseCard";
import Tag from "../components/Tag";
import Btn from "../components/Btn";
import Input from "../components/Input";
import { apiRequest, readApiJson } from "../utils/apiClient";

export default function UserDashboard({ courses, enrolledIds, pendingRequests, user, setPage }) {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [tickets, setTickets] = useState([]);
    const [ticketSubject, setTicketSubject] = useState("");
    const [ticketMessage, setTicketMessage] = useState("");
    const [ticketStatus, setTicketStatus] = useState({ type: null, text: "" });
    const [ticketSending, setTicketSending] = useState(false);

    const enrolledCourses = courses.filter(c => enrolledIds.includes(c.id));
    const pendingList = pendingRequests.filter(r => r.userEmail === user?.email && r.status === "pending");

    const loadInbox = async () => {
        if (!user?.email) return;
        try {
            const [nRes, tRes] = await Promise.all([
                apiRequest(`notifications/${encodeURIComponent(user.email)}`),
                apiRequest(`tickets?email=${encodeURIComponent(user.email)}`),
            ]);
            try {
                const { data: nData } = await readApiJson(nRes);
                if (nData.success) setNotifications(nData.notifications || []);
            } catch (e) {
                console.error(e);
            }
            try {
                const { data: tData } = await readApiJson(tRes);
                if (tData.success) setTickets(tData.tickets || []);
            } catch (e) {
                console.error(e);
            }
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        loadInbox();
        const id = setInterval(loadInbox, 15000);
        return () => clearInterval(id);
    }, [user?.email]);

    const markRead = async (nid) => {
        if (!user?.email) return;
        try {
            await apiRequest("notifications/read", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: user.email, id: nid }),
            });
            setNotifications((prev) => prev.map((n) => (n.id === nid ? { ...n, read: true } : n)));
        } catch (e) {
            console.error(e);
        }
    };

    const submitTicket = async (e) => {
        e.preventDefault();
        setTicketStatus({ type: null, text: "" });
        if (!ticketSubject.trim() || !ticketMessage.trim()) {
            setTicketStatus({ type: "err", text: "Subject and message are required." });
            return;
        }
        setTicketSending(true);
        try {
            const res = await apiRequest("tickets", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userEmail: user.email,
                    userName: user.name || user.email.split("@")[0],
                    subject: ticketSubject.trim(),
                    message: ticketMessage.trim(),
                }),
            });
            const { ok, status, data } = await readApiJson(res);
            if (!ok || !data.success) {
                const detail =
                    status === 502 || status === 503
                        ? "Backend is not running. In the project folder run: npm run server"
                        : "";
                throw new Error(data.message || detail || "Failed to submit ticket.");
            }
            setTicketSubject("");
            setTicketMessage("");
            setTicketStatus({ type: "ok", text: "Ticket submitted. We'll get back to you soon." });
            loadInbox();
        } catch (err) {
            const m = err?.message || "";
            const network =
                m === "Failed to fetch" ||
                m.includes("NetworkError") ||
                m.includes("Load failed");
            setTicketStatus({
                type: "err",
                text: network
                    ? "Cannot reach the API (port 5001). Run: npm run server — then try again."
                    : m || "Could not submit ticket.",
            });
        } finally {
            setTicketSending(false);
        }
    };

    return (
        <div style={{ minHeight: "100vh", background: T.bg, paddingTop: 124 }}>
            {/* Header / Stats */}
            <header style={{
                padding: "60px 40px",
                background: `radial-gradient(circle at 90% 10%, ${T.primary}12, transparent 50%),
                             radial-gradient(circle at 10% 90%, ${T.secondary}0F, transparent 50%), ${T.surface}`,
                borderBottom: `1px solid ${T.cardBorder}`,
                boxShadow: `0 15px 30px rgba(15, 23, 42, 0.04)`,
                position: "relative"
            }}>
                <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                    <div>
                        <Tag color={T.primary}>Learner Portal</Tag>
                        <h1 className="page-hero__title" style={{ fontSize: 42, fontWeight: 700, color: T.text, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>
                            Welcome back, <span className="gradient-text">{user?.name || user?.email.split("@")[0]}</span>
                        </h1>
                        <p style={{ color: T.muted, fontSize: 16 }}>Track your progress and access your premium learning materials.</p>
                    </div>
                    <div style={{ display: "flex", gap: 24 }}>
                        <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: 12, color: T.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Enrolled</div>
                            <div className="font-heading" style={{ fontSize: 32, fontWeight: 800, color: T.primary }}>{enrolledCourses.length}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: 12, color: T.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Pending</div>
                            <div className="font-heading" style={{ fontSize: 32, fontWeight: 800, color: T.secondary }}>{pendingList.length}</div>
                        </div>
                    </div>
                </div>
            </header>

            <div style={{ padding: "60px 40px", maxWidth: 1200, margin: "0 auto" }}>
                <section style={{ marginBottom: 56, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
                    <div style={{ background: T.surface, borderRadius: 20, border: `1px solid ${T.cardBorder}`, padding: 24 }}>
                        <h2 style={{ fontSize: 18, fontWeight: 800, color: T.text, margin: "0 0 16px" }}>Notifications</h2>
                        {notifications.length === 0 ? (
                            <p style={{ color: T.muted, fontSize: 14, margin: 0 }}>No notifications yet. Sign-in and enrollment updates appear here.</p>
                        ) : (
                            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
                                {notifications.slice(0, 8).map((n) => (
                                    <li
                                        key={n.id}
                                        style={{
                                            padding: 14,
                                            borderRadius: 12,
                                            background: n.read ? T.bg : `${T.primary}08`,
                                            border: `1px solid ${T.cardBorder}`,
                                        }}
                                    >
                                        <div style={{ fontWeight: 800, fontSize: 14, color: T.text }}>{n.title}</div>
                                        <p style={{ fontSize: 13, color: T.muted, margin: "6px 0 0", lineHeight: 1.5 }}>{n.message}</p>
                                        {!n.read && (
                                            <button
                                                type="button"
                                                onClick={() => markRead(n.id)}
                                                style={{
                                                    marginTop: 10,
                                                    background: "none",
                                                    border: "none",
                                                    color: T.primary,
                                                    fontWeight: 700,
                                                    fontSize: 12,
                                                    cursor: "pointer",
                                                    padding: 0,
                                                }}
                                            >
                                                Mark as read
                                            </button>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div style={{ background: T.surface, borderRadius: 20, border: `1px solid ${T.cardBorder}`, padding: 24 }}>
                        <h2 style={{ fontSize: 18, fontWeight: 800, color: T.text, margin: "0 0 8px" }}>Raise a support ticket</h2>
                        <p style={{ fontSize: 13, color: T.muted, margin: "0 0 16px", lineHeight: 1.55 }}>
                            Log billing, access, or technical issues. You’ll get a dashboard notification when we receive it.
                        </p>
                        <form onSubmit={submitTicket} style={{ display: "grid", gap: 12 }}>
                            <Input label="Subject" value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} placeholder="Brief summary" />
                            <div>
                                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: T.muted, marginBottom: 8 }}>Message</label>
                                <textarea
                                    value={ticketMessage}
                                    onChange={(e) => setTicketMessage(e.target.value)}
                                    rows={4}
                                    placeholder="Describe the issue…"
                                    style={{
                                        width: "100%",
                                        padding: "12px 14px",
                                        borderRadius: 12,
                                        border: `1px solid ${T.cardBorder}`,
                                        background: T.bg,
                                        color: T.text,
                                        fontSize: 14,
                                        fontFamily: "inherit",
                                    }}
                                />
                            </div>
                            {ticketStatus.type === "err" && (
                                <p style={{ color: T.danger, fontSize: 13, margin: 0 }}>{ticketStatus.text}</p>
                            )}
                            {ticketStatus.type === "ok" && (
                                <p style={{ color: T.success, fontSize: 13, margin: 0 }}>{ticketStatus.text}</p>
                            )}
                            <Btn type="submit" disabled={ticketSending} size="sm" style={{ justifySelf: "start" }}>
                                {ticketSending ? "Sending…" : "Submit ticket"}
                            </Btn>
                        </form>
                        {tickets.length > 0 && (
                            <div style={{ marginTop: 20, paddingTop: 20, borderTop: `1px solid ${T.cardBorder}` }}>
                                <div style={{ fontSize: 12, fontWeight: 800, color: T.muted, marginBottom: 10 }}>Your recent tickets</div>
                                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
                                    {tickets.slice(0, 5).map((t) => (
                                        <li key={t.id} style={{ fontSize: 13, color: T.text }}>
                                            <strong>{t.subject}</strong>
                                            <span style={{ color: T.muted }}> — {t.status}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>

                {/* Enrolled Courses */}
                <section style={{ marginBottom: 80 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
                        <h2 style={{ fontSize: 28, fontWeight: 700, color: T.text }}>My Courses</h2>
                        <div className="rainbow-line" style={{ height: 2, flex: 1, opacity: 0.3 }} />
                    </div>

                    {enrolledCourses.length > 0 ? (
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                                gap: 28,
                                justifyContent: "center",
                            }}
                        >
                            {enrolledCourses.map(course => (
                                <div key={course.id} style={{ display: "flex", justifyContent: "center" }}>
                                    <CourseCard
                                        course={course}
                                        enrolled={true}
                                        onView={() => setSelectedCourse(course)}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{
                            padding: 80, textAlign: "center", background: T.surface, borderRadius: 32, border: `1px dashed ${T.cardBorder}`,
                        }}>
                            <div style={{ color: T.muted, marginBottom: 24, display: "flex", justifyContent: "center" }}>
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                            </div>
                            <h3 style={{ color: T.text, fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Ready to start your journey?</h3>
                            <p style={{ color: T.muted, marginBottom: 32, maxWidth: 400, margin: "0 auto 32px" }}>Browse our premium courses and start learning the skills of the future today.</p>
                            <Btn size="lg" onClick={() => setPage("courses")}>Browse All Courses</Btn>
                        </div>
                    )}
                </section>

                {/* Pending Approvals */}
                {pendingList.length > 0 && (
                    <section className="fadeUp">
                        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
                            <h2 style={{ fontSize: 24, fontWeight: 700, color: T.text }}>Pending Approvals</h2>
                            <div style={{ width: 12, height: 12, borderRadius: "50%", background: T.warning, boxShadow: `0 0 10px ${T.warning}88` }} className="pulse" />
                        </div>
                        <div style={{ display: "grid", gap: 16 }}>
                            {pendingList.map((req, i) => (
                                <div key={i} style={{
                                    background: `${T.surface}88`, padding: "20px 32px", borderRadius: 20, border: `1px solid ${T.cardBorder}`,
                                    display: "flex", justifyContent: "space-between", alignItems: "center", backdropFilter: "blur(10px)"
                                }}>
                                    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                                        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${T.warning}15`, display: "flex", alignItems: "center", justifyContent: "center", color: T.warning }}>
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 700, color: T.text, fontSize: 16 }}>{req.courseName}</div>
                                            <div style={{ fontSize: 13, color: T.muted, marginTop: 2 }}>Order ID: #{String(req.id).slice(-8)}</div>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: "right" }}>
                                        <div style={{ color: T.warning, fontWeight: 700, fontSize: 14 }}>Awaiting Verification</div>
                                        <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>Usually approved in 5-15 mins</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {selectedCourse && (
                <CourseDetailModal
                    course={selectedCourse}
                    onClose={() => setSelectedCourse(null)}
                    enrolled={true}
                />
            )}
        </div>
    );
}
