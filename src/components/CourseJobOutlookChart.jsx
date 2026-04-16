import T from "../theme/theme";
import { getJobOutlookBars } from "../utils/courseJobOutlook";

export default function CourseJobOutlookChart({ course }) {
    if (!course) return null;
    const bars = getJobOutlookBars(course);
    const max = Math.max(...bars.map((b) => b.value), 1);

    return (
        <div
            style={{
                padding: 28,
                background: T.surface,
                borderRadius: 20,
                border: `1px solid ${T.cardBorder}`,
            }}
        >
            <h3
                style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: T.text,
                    margin: "0 0 6px",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                }}
            >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={T.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M3 3v18h18" />
                    <path d="M7 16V9M12 16V5M17 16v-5" />
                </svg>
                Job market outlook
            </h3>
            <p style={{ fontSize: 13, color: T.muted, margin: "0 0 20px", lineHeight: 1.55 }}>
                Relative indices for roles linked to this track (hiring activity, compensation trends, and skill fit). Use them as a directional guide alongside your own research.
            </p>
            <div style={{ display: "grid", gap: 14 }}>
                {bars.map((b) => (
                    <div key={b.label}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13, fontWeight: 700, color: T.text }}>
                            <span>{b.label}</span>
                            <span style={{ color: T.primary }}>{b.value}</span>
                        </div>
                        <div
                            style={{
                                height: 10,
                                borderRadius: 6,
                                background: `${T.primary}12`,
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    width: `${(b.value / max) * 100}%`,
                                    height: "100%",
                                    borderRadius: 6,
                                    background: `linear-gradient(90deg, ${T.primary}, ${T.secondary})`,
                                    transition: "width 0.6s ease",
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
