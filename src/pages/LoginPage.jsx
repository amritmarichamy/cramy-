import { useState } from "react";
import T from "../theme/theme";
import Btn from "../components/Btn";
import Input from "../components/Input";
import Logo from "../components/Logo";

import { API } from "../config/api";

export default function LoginPage({ setPage, setUser }) {
    const [step, setStep] = useState("email"); // email | otp
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSendOtp = async () => {
        if (!email || !email.includes("@")) { setError("Enter a valid email"); return; }
        setLoading(true);
        setError("");

        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(code);

        try {
            const response = await fetch(`${API}/send-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp: code })
            });
            const data = await response.json();
            if (data.success) {
                setStep("otp");
            } else {
                setError("Failed to send email. Check backend server.");
            }
        } catch (err) {
            setError("Backend server not reachable. Please start it.");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (otp !== generatedOtp) { setError("Invalid OTP. Please try again."); return; }
        setError("");
        const normalizedEmail = email.trim().toLowerCase();

        try {
            const res = await fetch(`${API}/users`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: normalizedEmail, name: normalizedEmail.split("@")[0] }),
            });
            const data = await res.json();
            if (!data.success || !data.user) {
                setError("Could not complete login. Is the server running?");
                return;
            }
            const userData = data.user;
            await window.storage.set("cramy_user", JSON.stringify(userData));
            setUser(userData);
            setPage(userData.role === "admin" ? "admin" : "userDash");
        } catch (e) {
            console.error("Error saving user session:", e);
            setError("Could not reach the server. Please try again.");
        }
    };

    return (
        <div style={{
            minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
            background: `radial-gradient(ellipse 80% 50% at 50% -20%, ${T.primary}18, transparent),
                         radial-gradient(circle at 10% 10%, ${T.primary}08, transparent 42%),
                         radial-gradient(circle at 90% 90%, ${T.secondary}10, transparent 42%),
                         linear-gradient(180deg, #F8FAFC 0%, ${T.bg} 45%)`,
            padding: "24px", position: "relative", overflow: "hidden",
        }}>
            <div style={{ position: "fixed", top: 24, left: 24, zIndex: 10 }}>
                <Logo size="sm" onClick={() => setPage("home")} />
            </div>
            <div className="hero-orb hero-orb-1" style={{ opacity: 0.85 }} aria-hidden />
            <div className="hero-orb hero-orb-2" style={{ opacity: 0.75 }} aria-hidden />
            <div className="rainbow-line" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, opacity: 0.85 }} />
            <div className="fadeUp glass-card-premium" style={{
                width: "100%", maxWidth: 460,
                borderRadius: 28, padding: "44px 40px 40px",
                boxShadow: `0 32px 64px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(255,255,255,0.8) inset, 0 0 0 2px ${T.cardBorder}`,
                border: `2px solid ${T.cardBorder}`,
                position: "relative", overflow: "hidden",
            }}>
                <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: 3,
                    background: T.gradientRainbow, backgroundSize: "200% 100%",
                    animation: "gradientShift 3s linear infinite",
                }} />

                {/* Logo */}
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <div style={{
                        width: 88, height: 88, margin: "0 auto 20px", borderRadius: "50%",
                        background: `linear-gradient(135deg, ${T.primary}12, ${T.secondary}12)`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: `0 12px 40px ${T.primary}20`,
                    }}>
                        <img src="/assets/logo.png" alt="" style={{ height: 56, width: 56, objectFit: "contain" }} />
                    </div>
                    <h2 style={{ fontSize: 28, fontWeight: 700, color: T.text, letterSpacing: "-0.03em" }}>
                        Welcome to <span className="gradient-text">Cramy</span>
                    </h2>
                    <p style={{ color: T.muted, fontSize: 14, marginTop: 6 }}>
                        {step === "email" ? "Sign in to your learning journey" : `OTP sent to ${email}`}
                    </p>
                </div>

                {step === "email" ? (
                    <>
                        <Input label="Email Address" type="email" placeholder="your@email.com"
                            value={email} onChange={e => setEmail(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && handleSendOtp()} />
                        {error && <p style={{ color: T.danger, fontSize: 13, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                            {error}
                        </p>}
                        <Btn onClick={handleSendOtp} disabled={loading} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }} size="lg">
                            {loading ? "Sending OTP..." : (
                                <>
                                    Send OTP
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                </>
                            )}
                        </Btn>
                    </>
                ) : (
                    <>
                        <div style={{ marginBottom: 24 }}>
                            <p style={{ fontSize: 13, color: T.muted, textAlign: "center", marginBottom: 16 }}>
                                We've sent a 6-digit code to <strong>{email}</strong>
                            </p>
                        </div>
                        <Input label="Enter 6-Digit OTP" type="text" placeholder="------"
                            value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                            style={{ textAlign: "center", fontSize: 24, letterSpacing: 6, fontWeight: 700 }}
                            onKeyDown={e => e.key === "Enter" && handleVerifyOtp()} />
                        {error && <p style={{ color: T.danger, fontSize: 13, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                            {error}
                        </p>}
                        <Btn onClick={handleVerifyOtp} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }} size="lg">
                            Verify & Login
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </Btn>
                        <div style={{ textAlign: "center", marginTop: 12 }}>
                            <button onClick={() => { setStep("email"); setError(""); }} style={{
                                background: "none", border: "none", color: T.muted, fontSize: 13, cursor: "pointer",
                                display: "inline-flex", alignItems: "center", gap: 4
                            }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                                Change email
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
