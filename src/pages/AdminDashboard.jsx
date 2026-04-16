import { useState, useEffect } from "react";
import T from "../theme/theme";
import Tag from "../components/Tag";
import Btn from "../components/Btn";
import { apiRequest, readApiJson } from "../utils/apiClient";

export default function AdminDashboard({ courses, setCourses, pendingRequests, setPendingRequests, users, setEnrolledIds, user, setPage }) {
    const [tab, setTab] = useState("overview");
    const [metrics, setMetrics] = useState({ totalRevenue: 0, totalClients: 0, totalSells: 0, activeUsers: 0 });
    const [editingCourse, setEditingCourse] = useState(null);
    const [isAdding, setIsAdding] = useState(false);
    const [courseForm, setCourseForm] = useState({ name: "", price: 0, category: "", level: "Advanced" });
    const [tickets, setTickets] = useState([]);

    // Auto-fetch metrics and pending requests on mount
    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [metricsRes, pendingRes, ticketsRes] = await Promise.all([
                    apiRequest("revenue"),
                    apiRequest("pending-requests"),
                    apiRequest("tickets"),
                ]);
                const { data: metricsData } = await readApiJson(metricsRes);
                const { data: pendingData } = await readApiJson(pendingRes);
                const { data: ticketsData } = await readApiJson(ticketsRes);
                if (metricsData.success) setMetrics(metricsData.metrics);
                if (pendingData.success) setPendingRequests(pendingData.requests);
                if (ticketsData.success) setTickets(ticketsData.tickets || []);
            } catch (e) {
                console.error("Dashboard load failed:", e);
            }
        };
        loadDashboard();
    }, []);

    const fetchMetrics = async () => {
        try {
            const res = await apiRequest("revenue");
            const { data } = await readApiJson(res);
            if (data.success) setMetrics(data.metrics);
        } catch (e) { console.error("Metrics fetch failed:", e); }
    };

    const fetchPending = async () => {
        try {
            const res = await apiRequest("pending-requests");
            const { data } = await readApiJson(res);
            if (data.success) setPendingRequests(data.requests);
            fetchMetrics();
        } catch (e) { console.error("Refresh failed:", e); }
    };

    const handleSaveCourse = async () => {
        try {
            const res = await apiRequest("courses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(courseForm),
            });
            const { data } = await readApiJson(res);
            if (data.success) {
                if (courseForm.id) {
                    setCourses(prev => prev.map(c => c.id === data.course.id ? { ...c, ...data.course } : c));
                } else {
                    setCourses(prev => [...prev, data.course]);
                }
                setEditingCourse(null);
                setIsAdding(false);
                setCourseForm({ name: "", price: 0, category: "", level: "Advanced" });
                alert("Course saved successfully!");
            }
        } catch (e) { console.error("Error saving course:", e); }
    };

    const handleApprove = async (req) => {
        try {
            const res = await apiRequest("approve-request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ requestId: req.id }),
            });
            const { data } = await readApiJson(res);
            if (data.success) {
                setPendingRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: 'completed' } : r));
                fetchMetrics(); // Update revenue immediately
                alert(`Approved enrollment for ${req.userName}`);
            }
        } catch (e) { console.error("Error approving request:", e); }
    };

    const handleReject = async (req) => {
        if (!confirm("Reject this request?")) return;
        try {
            const res = await apiRequest("reject-request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ requestId: req.id }),
            });
            const { data } = await readApiJson(res);
            if (data.success) {
                setPendingRequests(prev => prev.filter(r => r.id !== req.id));
            }
        } catch (e) { }
    };

    const handleFileUpload = async (e, courseId) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.type !== "application/pdf") {
            alert("Please upload a PDF file.");
            return;
        }

        const formData = new FormData();
        formData.append("brochure", file);
        formData.append("courseId", courseId);

        try {
            const res = await apiRequest("upload-brochure", {
                method: "POST",
                body: formData,
            });
            const { data } = await readApiJson(res);
            if (data.success) {
                alert("Brochure uploaded successfully!");
                setCourses(prev => prev.map(c =>
                    c.id === courseId ? { ...c, brochureUrl: data.brochureUrl } : c
                ));
            }
        } catch (err) {
            console.error("Upload failed", err);
        }
    };

    return (
        <div style={{ minHeight: "100vh", background: T.bg, paddingTop: 124 }}>
            <header style={{
                padding: "60px 40px",
                background: `radial-gradient(circle at 90% 10%, ${T.primary}12, transparent 50%), ${T.surface}`,
                borderBottom: `1px solid ${T.cardBorder}`,
                boxShadow: `0 15px 30px rgba(15, 23, 42, 0.04)`,
            }}>
                <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <Tag color={T.primary}>System Administrator</Tag>
                        <h1 style={{ fontSize: 42, fontWeight: 700, color: T.text, margin: "16px 0 8px", letterSpacing: "-0.03em" }}>Control Center</h1>
                        <p style={{ color: T.muted, fontSize: 16 }}>Manage platform growth and course catalog.</p>
                    </div>
                    <Btn variant="outline" onClick={fetchPending} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.85.83 6.72 2.24"></path><path d="M21 3v9h-9"></path></svg>
                        Refresh All Data
                    </Btn>
                </div>
            </header>

            <div style={{ padding: "40px", maxWidth: 1200, margin: "0 auto" }}>
                {/* Tabs */}
                <div style={{ display: "flex", gap: 32, marginBottom: 40, borderBottom: `1px solid ${T.cardBorder}` }}>
                    {["overview", "requests", "tickets", "users", "courses"].map(t => (
                        <button key={t} onClick={() => setTab(t)} style={{
                            background: "none", border: "none", padding: "12px 4px", fontSize: 15, fontWeight: 700,
                            color: tab === t ? T.primary : T.muted, cursor: "pointer", transition: "all 0.2s",
                            borderBottom: `2px solid ${tab === t ? T.primary : "transparent"}`,
                            textTransform: "capitalize"
                        }}>{t}</button>
                    ))}
                </div>

                {tab === "overview" && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }} className="fadeUp">
                        <div style={{ background: T.surface, padding: 32, borderRadius: 24, border: `1px solid ${T.cardBorder}` }}>
                            <div style={{ fontSize: 13, color: T.muted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 800, marginBottom: 12 }}>Total Revenue</div>
                            <div className="font-heading" style={{ fontSize: 36, fontWeight: 800, color: T.primary }}>₹{metrics.totalRevenue.toLocaleString()}</div>
                        </div>
                        <div style={{ background: T.surface, padding: 32, borderRadius: 24, border: `1px solid ${T.cardBorder}` }}>
                            <div style={{ fontSize: 13, color: T.muted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 800, marginBottom: 12 }}>Total Clients</div>
                            <div className="font-heading" style={{ fontSize: 36, fontWeight: 800, color: T.text }}>{metrics.totalClients}</div>
                        </div>
                        <div style={{ background: T.surface, padding: 32, borderRadius: 24, border: `1px solid ${T.cardBorder}` }}>
                            <div style={{ fontSize: 13, color: T.muted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 800, marginBottom: 12 }}>Courses Selled</div>
                            <div className="font-heading" style={{ fontSize: 36, fontWeight: 800, color: T.secondary }}>{metrics.totalSells}</div>
                        </div>
                        <div style={{ background: T.surface, padding: 32, borderRadius: 24, border: `1px solid ${T.cardBorder}` }}>
                            <div style={{ fontSize: 13, color: T.muted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 800, marginBottom: 12 }}>Total Users</div>
                            <div className="font-heading" style={{ fontSize: 36, fontWeight: 800, color: T.text }}>{metrics.activeUsers}</div>
                        </div>
                    </div>
                )}

                {tab === "tickets" && (
                    <section className="fadeUp">
                        {tickets.length === 0 ? (
                            <div style={{ padding: 60, textAlign: "center", color: T.muted }}>No support tickets yet.</div>
                        ) : (
                            <div style={{ display: "grid", gap: 12 }}>
                                {tickets.map((tk) => (
                                    <div
                                        key={tk.id}
                                        style={{
                                            background: T.surface,
                                            padding: 20,
                                            borderRadius: 16,
                                            border: `1px solid ${T.cardBorder}`,
                                        }}
                                    >
                                        <div style={{ fontWeight: 800, color: T.text }}>{tk.subject}</div>
                                        <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>
                                            {tk.userName} · {tk.userEmail}
                                        </div>
                                        <p style={{ fontSize: 14, color: T.text, marginTop: 12, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>
                                            {tk.message}
                                        </p>
                                        <div style={{ marginTop: 12 }}>
                                            <Tag color={T.warning}>{tk.status}</Tag>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {tab === "requests" && (
                    <section className="fadeUp">
                        {pendingRequests.filter(r => r.status === "pending").length === 0 ? (
                            <div style={{ padding: 100, textAlign: "center", background: T.surface, borderRadius: 32, border: `1px dashed ${T.cardBorder}` }}>
                                <div style={{ color: T.muted, marginBottom: 20, display: "flex", justifyContent: "center" }}>
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
                                </div>
                                <h3 style={{ color: T.text, fontSize: 18, fontWeight: 700 }}>All Caught Up!</h3>
                                <p style={{ color: T.muted }}>No pending enrollment requests.</p>
                            </div>
                        ) : (
                            <div style={{ display: "grid", gap: 16 }}>
                                {pendingRequests.filter(r => r.status === "pending").map(req => (
                                    <div key={req.id} style={{
                                        background: T.surface, padding: 24, borderRadius: 20, border: `1px solid ${T.cardBorder}`,
                                        display: "flex", justifyContent: "space-between", alignItems: "center"
                                    }}>
                                        <div>
                                            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
                                                <div style={{ fontWeight: 800, fontSize: 18, color: T.text }}>{req.userName}</div>
                                                <Tag color={T.primary}>₹{req.amount}</Tag>
                                            </div>
                                            <div style={{ color: T.muted, fontSize: 14 }}>{req.courseName} • {req.userEmail}</div>
                                        </div>
                                        <div style={{ display: "flex", gap: 12 }}>
                                            <Btn onClick={() => handleApprove(req)}>Approve</Btn>
                                            <Btn variant="outline" onClick={() => handleReject(req)}>Reject</Btn>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {tab === "courses" && (
                    <section className="fadeUp">
                        <div style={{ marginBottom: 24, display: "flex", justifyContent: "flex-end" }}>
                            <Btn onClick={() => { setIsAdding(true); setCourseForm({ name: "", price: 0, category: "", level: "Advanced" }); }} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                New Course
                            </Btn>
                        </div>
                        <div style={{ background: T.surface, borderRadius: 24, border: `1px solid ${T.cardBorder}`, overflow: "hidden" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                                <thead>
                                    <tr style={{ background: `${T.primary}08`, borderBottom: `1px solid ${T.cardBorder}` }}>
                                        <th style={{ padding: "20px 24px", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>Course Info</th>
                                        <th style={{ padding: "20px 24px", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>Price (Fee)</th>
                                        <th style={{ padding: "20px 24px", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>Reviews / FAQs</th>
                                        <th style={{ padding: "20px 24px", textAlign: "right", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courses.map((c, i) => (
                                        <tr key={i} style={{ borderBottom: `1px solid ${T.cardBorder}` }}>
                                            <td style={{ padding: "20px 24px" }}>
                                                <div style={{ fontWeight: 700, color: T.text }}>{c.name}</div>
                                                <div style={{ fontSize: 12, color: T.muted }}>{c.category}</div>
                                            </td>
                                            <td style={{ padding: "20px 24px" }}>
                                                <div style={{ fontWeight: 800, color: T.primary, fontSize: 16 }}>₹{c.price?.toLocaleString()}</div>
                                            </td>
                                            <td style={{ padding: "20px 24px" }}>
                                                <div style={{ fontSize: 13, color: T.muted }}>{(c.faqs || []).length} FAQs</div>
                                                <div style={{ fontSize: 13, color: T.muted }}>{(c.benefits || []).length} Benefits</div>
                                            </td>
                                             <td style={{ padding: "20px 24px", textAlign: "right" }}>
                                                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                                                    <Btn variant="outline" size="sm" onClick={() => { setEditingCourse(c); setCourseForm(c); }}>Edit</Btn>
                                                    <label style={{
                                                        padding: "8px 12px", borderRadius: 8, background: T.primary, color: "#fff",
                                                        cursor: "pointer", fontSize: 12, fontWeight: 700
                                                    }}>
                                                        PDF
                                                        <input type="file" accept=".pdf" style={{ display: "none" }} onChange={(e) => handleFileUpload(e, c.id)} />
                                                    </label>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}
                {tab === "users" && (
                    <section className="fadeUp">
                        <div style={{ background: T.surface, borderRadius: 24, border: `1px solid ${T.cardBorder}`, overflow: "hidden" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                                <thead>
                                    <tr style={{ background: `${T.primary}08`, borderBottom: `1px solid ${T.cardBorder}` }}>
                                        <th style={{ padding: "20px 24px", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>User</th>
                                        <th style={{ padding: "20px 24px", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>Email</th>
                                        <th style={{ padding: "20px 24px", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>Role</th>
                                        <th style={{ padding: "20px 24px", color: T.muted, fontSize: 13, textTransform: "uppercase" }}>Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.values(users).map((u, i) => (
                                        <tr key={i} style={{ borderBottom: `1px solid ${T.cardBorder}` }}>
                                            <td style={{ padding: "20px 24px", fontWeight: 700, color: T.text }}>{u.name || "Anonymous"}</td>
                                            <td style={{ padding: "20px 24px", color: T.muted }}>{u.email}</td>
                                            <td style={{ padding: "20px 24px" }}><Tag color={u.role === "admin" ? T.secondary : T.primary}>{u.role}</Tag></td>
                                            <td style={{ padding: "20px 24px", color: T.muted }}>{new Date(u.joinedAt || Date.now()).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {/* Edit/Add Modal */}
                {(editingCourse || isAdding) && (
                    <div style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
                        <div style={{ background: T.bg, width: "100%", maxWidth: 600, maxHeight: "90vh", borderRadius: 32, padding: 40, overflowY: "auto" }}>
                            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24 }}>{isAdding ? "Add New Course" : "Edit Course"}</h2>
                            <div style={{ display: "grid", gap: 20 }}>
                                <div>
                                    <label style={{ display: "block", fontSize: 12, fontWeight: 800, color: T.muted, marginBottom: 8 }}>COURSE NAME</label>
                                    <input
                                        value={courseForm.name}
                                        onChange={e => setCourseForm(prev => ({ ...prev, name: e.target.value }))}
                                        style={{ width: "100%", padding: "16px", borderRadius: 12, border: `1px solid ${T.cardBorder}`, background: T.surface, color: T.text }}
                                    />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                                    <div>
                                        <label style={{ display: "block", fontSize: 12, fontWeight: 800, color: T.muted, marginBottom: 8 }}>COURSE FEE (₹)</label>
                                        <input
                                            type="number"
                                            value={courseForm.price}
                                            onChange={e => setCourseForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                                            style={{ width: "100%", padding: "16px", borderRadius: 12, border: `1px solid ${T.cardBorder}`, background: T.surface, color: T.text }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: "block", fontSize: 12, fontWeight: 800, color: T.muted, marginBottom: 8 }}>CATEGORY</label>
                                        <input
                                            value={courseForm.category}
                                            onChange={e => setCourseForm(prev => ({ ...prev, category: e.target.value }))}
                                            style={{ width: "100%", padding: "16px", borderRadius: 12, border: `1px solid ${T.cardBorder}`, background: T.surface, color: T.text }}
                                        />
                                    </div>
                                </div>
                                <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                                    <Btn style={{ flex: 1 }} onClick={handleSaveCourse}>Save Changes</Btn>
                                    <Btn variant="outline" onClick={() => { setEditingCourse(null); setIsAdding(false); setCourseForm({ name: "", price: 0, category: "", level: "Advanced" }); }}>Cancel</Btn>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
