import T from "../theme/theme";

export default function Btn({ children, onClick, variant = "primary", size = "md", style: s, disabled, type = "button", title, outlineAccentColor, ...rest }) {
    const pad = size === "sm" ? "7px 16px" : size === "lg" ? "13px 34px" : "9px 22px";
    const fs = size === "sm" ? 12 : size === "lg" ? 15 : 14;
    const radius = size === "sm" ? 10 : 14;
    const outlineAccent = outlineAccentColor || T.primary;

    const styles = {
        primary: {
            background: T.gradientPrimary,
            color: "#fff", border: "none",
            boxShadow: `0 6px 20px -4px ${T.primary}55, 0 2px 8px rgba(15, 23, 42, 0.06)`,
        },
        outline: {
            background: "transparent",
            color: outlineAccent,
            border: `1.5px solid ${outlineAccent}60`,
        },
        ghost: {
            background: "transparent",
            color: T.muted,
            border: "none",
        },
        danger: {
            background: T.gradientSunset,
            color: "#fff",
            border: "none",
            boxShadow: "0 4px 12px rgba(239,68,68,0.3)",
        },
    };

    return (
        <button
            type={type}
            title={title}
            onClick={onClick}
            disabled={disabled}
            {...rest}
            style={{
                padding: pad, fontSize: fs, fontWeight: 700,
                borderRadius: radius,
                transition: "all 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                fontFamily: "'Plus Jakarta Sans', 'Outfit', system-ui, sans-serif",
                letterSpacing: "-0.01em",
                ...styles[variant],
                ...s,
            }}
            onMouseEnter={e => {
                if (disabled) return;
                e.currentTarget.style.transform = "translateY(-2px) scale(1.02)";
                if (variant === "primary") {
                    e.currentTarget.style.boxShadow = `0 16px 36px -8px ${T.primary}65, 0 4px 16px rgba(109, 40, 217, 0.12)`;
                } else if (variant === "outline") {
                    e.currentTarget.style.background = `${outlineAccent}10`;
                    e.currentTarget.style.borderColor = outlineAccent;
                }
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = "";
                if (variant === "primary") {
                    e.currentTarget.style.boxShadow = `0 6px 20px -4px ${T.primary}55, 0 2px 8px rgba(15, 23, 42, 0.06)`;
                } else if (variant === "outline") {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = `${outlineAccent}60`;
                }
            }}
        >{children}</button>
    );
}
