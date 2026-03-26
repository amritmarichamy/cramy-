import T from "../theme/theme";

export default function Logo({ size = "md", style = {}, onClick }) {
    const sizes = {
        sm: { icon: 32, font: 18, gap: 10, svg: 16 },
        md: { icon: 40, font: 24, gap: 12, svg: 20 },
        lg: { icon: 48, font: 30, gap: 14, svg: 24 },
    };

    const s = sizes[size] || sizes.md;

    return (
        <div 
            onClick={onClick}
            style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: s.gap, 
                cursor: onClick ? "pointer" : "default",
                ...style 
            }}
        >
            <img 
                src="/assets/logo.png" 
                alt="Cramy Logo" 
                style={{ 
                    height: s.icon, 
                    width: s.icon, 
                    objectFit: "contain" 
                }} 
            />
            <span className="font-heading" style={{
                fontWeight: 800,
                fontSize: s.font,
                color: T.text,
                letterSpacing: "-0.03em",
            }}>
                Cramy
            </span>
        </div>
    );
}
