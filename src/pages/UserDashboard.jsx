import { useState } from "react";
import T from "../theme/theme";
import CourseDetailModal from "../components/CourseDetailModal";
import CourseCard from "../components/CourseCard";
import Tag from "../components/Tag";
import Btn from "../components/Btn";

export default function UserDashboard({ courses, enrolledIds, pendingRequests, user, setPage }) {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const enrolledCourses = courses.filter(c => enrolledIds.includes(c.id));
    const pendingList = pendingRequests.filter(r => r.userEmail === user?.email && r.status === "pending");

    return (
        <div style={{ minHeight: "100vh", background: T.bg, paddingTop: 80 }}>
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

            <main style={{ padding: "60px 40px", maxWidth: 1200, margin: "0 auto" }}>
                {/* Enrolled Courses */}
                <section style={{ marginBottom: 80 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
                        <h2 style={{ fontSize: 28, fontWeight: 700, color: T.text }}>My Courses</h2>
                        <div className="rainbow-line" style={{ height: 2, flex: 1, opacity: 0.3 }} />
                    </div>

                    {enrolledCourses.length > 0 ? (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 30 }}>
                            {enrolledCourses.map(course => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    enrolled={true}
                                    onView={() => setSelectedCourse(course)}
                                />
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
            </main>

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
