import { useState, useEffect, useMemo } from "react";
import T from "../theme/theme";

/**
 * Full-color marks from Wikimedia Commons (official-style wordmarks / logos).
 * Simple Icons is the last fallback (single-color glyph, but still on-brand).
 */
const ICON_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@11.3.0/icons";

const PARTNERS = [
    {
        name: "Google",
        slug: "google",
        sources: [
            "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
        ],
    },
    {
        name: "Microsoft",
        slug: "microsoft",
        sources: [
            "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
        ],
    },
    {
        name: "Amazon",
        slug: "amazon",
        sources: [
            "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        ],
    },
    {
        name: "IBM",
        slug: "ibm",
        sources: [
            "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
        ],
    },
    {
        name: "Accenture",
        slug: "accenture",
        sources: [
            "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
        ],
    },
    {
        name: "TCS",
        slug: "tcs",
        sources: [
            "/partners/tcs.svg",
        ],
    },
    {
        name: "Infosys",
        slug: "infosys",
        sources: [
            "/partners/infosys.svg",
        ],
    },
    {
        name: "Wipro",
        slug: "wipro",
        sources: [
            "/partners/wipro.svg",
        ],
    },
];

function resolveSources(entry) {
    const fallback = `${ICON_BASE}/${entry.slug}.svg`;
    return [...entry.sources, fallback];
}

function PartnerLogo({ name, sources }) {
    const listKey = sources.join("|");
    const list = useMemo(() => [...new Set(sources.filter(Boolean))], [listKey]);
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        setIdx(0);
    }, [listKey]);

    if (idx >= list.length) {
        return (
            <span
                className="font-heading"
                style={{
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: T.text,
                    opacity: 0.75,
                    whiteSpace: "nowrap",
                }}
            >
                {name}
            </span>
        );
    }

    return (
        <img
            src={list[idx]}
            alt=""
            width={120}
            height={40}
            loading="lazy"
            decoding="async"
            className="partner-marquee__logo partner-marquee__logo--color"
            onError={() => setIdx((p) => p + 1)}
            style={{
                height: 32,
                width: "auto",
                maxWidth: 126,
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
                    <div key={`${p.slug}-${i}`} className="partner-marquee__slot" title={p.name}>
                        <PartnerLogo name={p.name} sources={resolveSources(p)} />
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
