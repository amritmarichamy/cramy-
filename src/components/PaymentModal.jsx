import { useState, useEffect, useMemo } from "react";
import T from "../theme/theme";
import Btn from "./Btn";
import Input from "./Input";
import { UPI_ID } from "../config/contact";

function normalizeCouponCode(s) {
    return String(s || "").trim().toUpperCase().replace(/\s+/g, "");
}

export default function PaymentModal({ course, onConfirm, onCancel, onGoToDashboard }) {
    const basePrice = course?.price ?? 0;
    const [couponInput, setCouponInput] = useState("");
    const [couponError, setCouponError] = useState("");

    const { finalAmount, appliedCode, percentOff } = useMemo(() => {
        const promo = course?.offerPromo;
        const entered = normalizeCouponCode(couponInput);
        if (promo?.code && entered && normalizeCouponCode(promo.code) === entered) {
            const pct = Math.min(90, Math.max(1, Number(promo.percentOff) || 0));
            const discounted = Math.max(1, Math.round((basePrice * (100 - pct)) / 100));
            return { finalAmount: discounted, appliedCode: promo.code, percentOff: pct };
        }
        return { finalAmount: basePrice, appliedCode: null, percentOff: 0 };
    }, [course?.offerPromo, couponInput, basePrice]);

    const upiPayload = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent("Cramy")}&am=${finalAmount}&cu=INR`;
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiPayload)}`;
    const [isSuccess, setIsSuccess] = useState(false);
    const [confirmedAmount, setConfirmedAmount] = useState(null);

    useEffect(() => {
        const html = document.documentElement;
        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = document.body.style.overflow;
        html.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        return () => {
            html.style.overflow = prevHtmlOverflow;
            document.body.style.overflow = prevBodyOverflow;
        };
    }, []);

    const handleConfirm = async () => {
        if (course?.offerPromo?.code && couponInput.trim() && !appliedCode) {
            setCouponError("Enter the correct offer code for this course, or clear the field to pay full price.");
            return;
        }
        setCouponError("");
        setConfirmedAmount(finalAmount);
        await onConfirm({
            amount: finalAmount,
            couponCode: appliedCode || null,
            baseAmount: basePrice,
        });
        setIsSuccess(true);
    };

    const rupee = "\u20b9";

    if (isSuccess) {
        const paid = confirmedAmount ?? basePrice;
        return (
            <div className="payment-modal-scrim" role="presentation">
                <div className="scaleIn payment-modal__panel" style={{
                    width: "100%", maxWidth: 400, background: T.card,
                    borderRadius: 28, border: `1px solid ${T.cardBorder}`,
                    padding: 40, position: "relative", textAlign: "center",
                    boxShadow: `0 40px 100px rgba(0,0,0,0.6), 0 0 60px ${T.primary}10`,
                    maxHeight: "min(92vh, 92dvh)",
                    overflowY: "auto",
                }}>
                    <div style={{
                        width: 80, height: 80, borderRadius: "50%", background: `${T.success}15`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: T.success, margin: "0 auto 24px", border: `2px solid ${T.success}30`,
                    }}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>

                    <h2 style={{ fontSize: 28, fontWeight: 700, color: T.text, marginBottom: 8 }}>Request Submitted!</h2>
                    <p style={{ color: T.muted, fontSize: 14, marginBottom: 32 }}>Your enrollment request for <strong>{course.name}</strong> has been submitted for admin approval.</p>

                    <div style={{
                        background: `${T.surface}`, borderRadius: 20, padding: 24,
                        border: `1px dashed ${T.cardBorder}`, marginBottom: 32,
                        textAlign: "left"
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                            <span style={{ fontSize: 12, color: T.muted }}>Transaction ID</span>
                            <span style={{ fontSize: 12, fontWeight: 700, color: T.text }}>#TXN{Date.now().toString().slice(-8)}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                            <span style={{ fontSize: 12, color: T.muted }}>Amount Paid</span>
                            <span style={{ fontSize: 12, fontWeight: 700, color: T.primary }}>{rupee}{paid.toLocaleString()}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ fontSize: 12, color: T.muted }}>Status</span>
                            <span style={{ fontSize: 12, fontWeight: 700, color: T.warning }}>Awaiting Admin Approval</span>
                        </div>
                    </div>

                    <Btn onClick={() => { onCancel(); if (onGoToDashboard) onGoToDashboard(); }} style={{ width: "100%" }} size="lg">Go to Dashboard</Btn>
                </div>
            </div>
        );
    }

    return (
        <div className="payment-modal-scrim" role="presentation">
            <div className="scaleIn payment-modal__panel" style={{
                width: "100%", maxWidth: 460, background: T.card,
                borderRadius: 28, border: `1px solid ${T.cardBorder}`,
                padding: "clamp(20px, 4vw, 40px)", position: "relative", overflowX: "hidden", overflowY: "auto",
                boxShadow: `0 40px 100px rgba(0,0,0,0.6), 0 0 60px ${T.primary}10`,
                maxHeight: "min(92vh, 92dvh)",
            }}>
                <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: 4,
                    background: T.gradientRainbow, backgroundSize: "200% 100%",
                    animation: "gradientShift 3s linear infinite",
                }} />

                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <div style={{
                        width: 60, height: 60, borderRadius: 16, background: `${T.primary}15`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: T.primary, margin: "0 auto 20px", border: `1px solid ${T.primary}30`,
                    }}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                    </div>
                    <h2 style={{ fontSize: 26, fontWeight: 700, color: T.text }}>Unlock Course</h2>
                    <p style={{ color: T.muted, fontSize: 14, marginTop: 8 }}>
                        You are enrolling in <strong>{course.name}</strong>
                    </p>
                </div>

                {course?.offerPromo?.code && (
                    <div style={{ marginBottom: 20, textAlign: "left" }}>
                        <Input
                            label={`Offer code (${course.offerPromo.percentOff}% off)`}
                            placeholder={course.offerPromo.code}
                            value={couponInput}
                            onChange={(e) => {
                                setCouponInput(e.target.value);
                                setCouponError("");
                            }}
                        />
                        {appliedCode && (
                            <p style={{ fontSize: 13, fontWeight: 700, color: T.success, margin: "8px 0 0" }}>
                                Applied {appliedCode} — you save {percentOff}% ({rupee}{(basePrice - finalAmount).toLocaleString()})
                            </p>
                        )}
                        {couponError && (
                            <p style={{ fontSize: 13, color: T.danger, margin: "8px 0 0" }}>{couponError}</p>
                        )}
                    </div>
                )}

                <div style={{
                    background: `${T.bg}80`, borderRadius: 20, padding: 24,
                    border: `1px solid ${T.cardBorder}`, marginBottom: 32,
                    textAlign: "center"
                }}>
                    <div style={{ fontSize: 12, color: T.muted, textTransform: "uppercase", fontWeight: 800, letterSpacing: 1 }}>Amount to Pay</div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: T.primary, margin: "8px 0" }}>
                        {rupee}{finalAmount.toLocaleString()}
                        {appliedCode && basePrice !== finalAmount && (
                            <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: T.muted, textDecoration: "line-through" }}>
                                {rupee}{basePrice.toLocaleString()}
                            </span>
                        )}
                    </div>
                    <div style={{ fontSize: 12, color: T.muted }}>Scan QR to pay with any UPI App</div>

                    <div style={{
                        marginTop: 24, padding: 12, background: "#fff", borderRadius: 16,
                        width: "min(100%, 220px)", maxWidth: "100%", margin: "24px auto 0",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                        boxSizing: "border-box",
                    }}>
                        <img
                            src={qrSrc}
                            alt="Payment QR"
                            style={{
                                display: "block",
                                width: "100%",
                                maxWidth: 180,
                                height: "auto",
                                aspectRatio: "1",
                                margin: "0 auto",
                            }}
                        />
                    </div>
                    <div style={{ marginTop: 12, fontSize: 11, color: T.muted }}>UPI ID: {UPI_ID}</div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <Btn variant="ghost" onClick={onCancel} style={{ fontSize: 14 }}>Go Back</Btn>
                    <Btn onClick={handleConfirm} style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
                        Confirm Payment & Start Learning
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </Btn>
                </div>

                <p style={{ textAlign: "center", color: T.muted, fontSize: 11, marginTop: 20 }}>
                    Enrollment is granted instantly upon payment verification.
                </p>
            </div>
        </div>
    );
}
