import { useState } from "react";
import T from "../theme/theme";

/** Simple Icons v11 slugs — SVGs from jsDelivr (brand guidelines: display as provided). */
const PARTNERS = [
    { name: "Google", slug: "google" },
    { name: "Microsoft", slug: "microsoft" },
    { name: "Amazon", slug: "amazon" },
    { name: "IBM", slug: "ibm" },
    { name: "Accenture", slug: "accenture" },
    { name: "TCS", slug: "tcs" },
    { name: "Infosys", slug: "infosys" },
    { name: "Wipro", slug: "wipro" },
];

const ICON_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@11.3.0/icons";

function PartnerLogo({ name, slug }) {
    const [broken, setBroken] = useState(false);
    const src = `${ICON_BASE}/${slug}.svg`;

    if (broken) {
        return (
                <span className="font-heading" style={{
                fontSize: 13, fontWeight: 700, letterSpacing: "0.06em",
                color: T.text, opacity: 0.75,
                whiteSpace: "nowrap",
            }}>
                {name}
            </span>
        );
    }

    return (
        <img
            src={src}
            alt=""
            width={120}
            height={40}
            loading="lazy"
            decoding="async"
            className="partner-marquee__logo"
            onError={() => setBroken(true)}
            style={{
                height: 34,
                width: "auto",
                maxWidth: 120,
                objectFit: "contain",
                objectPosition: "center",
            }}
        />
    );
}

function LogoRow({ reverse }) {
    const doubled = [...PARTNERS, ...PARTNERS];
    return (
        <div className="marquee-container">
            <div className={`marquee-track partner-marquee__track ${reverse ? "marquee-track--partners-reverse" : "marquee-track--partners"}`}>
                {doubled.map((p, i) => (
                    <div
                        key={`${p.slug}-${i}`}
                        className="partner-marquee__slot"
                        title={p.name}
                    >
                        <PartnerLogo name={p.name} slug={p.slug} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function PartnerMarquee() {
    return (
        <section
            className="partner-marquee-section partner-marquee-section--premium"
            style={{
                position: "relative",
                overflow: "hidden",
            }}
        >
            <div
                className="partner-marquee__glow"
                aria-hidden
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "min(90vw, 900px)",
                    height: 120,
                    background: `radial-gradient(ellipse at center, ${T.primary}12 0%, transparent 70%)`,
                    pointerEvents: "none",
                }}
            />
            <div style={{ textAlign: "center", marginBottom: 22, position: "relative", zIndex: 1 }}>
                <span
                    className="partner-marquee__label"
                    style={{
                        fontSize: 11,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.28em",
                        color: T.muted,
                    }}
                >
                    Our alumni work at
                </span>
            </div>
            <div
                className="partner-marquee__stack"
                style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative", zIndex: 1 }}
            >
                <LogoRow reverse={false} />
                <LogoRow reverse />
            </div>
        </section>
    );
}
