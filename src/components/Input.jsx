import T from "../theme/theme";

export default function Input({ label, ...props }) {
    return (
        <div style={{ marginBottom: 16 }}>
            {label && <label style={{ display: "block", fontSize: 13, color: T.muted, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{label}</label>}
            <input
                {...props}
                style={{
                    width: "100%", padding: "12px 16px", background: T.surface,
                    border: `1.5px solid ${T.cardBorder}`, borderRadius: 10, color: T.text, fontSize: 14,
                    outline: "none", transition: "border 0.2s",
                    ...props.style,
                }}
                onFocus={e => e.target.style.borderColor = T.primary}
                onBlur={e => e.target.style.borderColor = T.cardBorder}
            />
        </div>
    );
}
