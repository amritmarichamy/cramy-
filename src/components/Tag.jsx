import T from "../theme/theme";

export default function Tag({ children, color, className = "" }) {
    return (
        <span
            className={className}
            style={{
                padding: "6px 14px",
                background: color === T.primary ? T.gradientPrimary : color === T.danger ? T.gradientSunset : `${color}20`,
                color: (color === T.primary || color === T.danger) ? "#fff" : color,
                borderRadius: 100, fontSize: 11, fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.12em",
                border: (color === T.primary || color === T.danger) ? "none" : `1px solid ${color}40`,
                display: "inline-block",
            }}
        >{children}</span>
    );
}
