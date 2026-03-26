import T from "../theme/theme";

const DOMAINS = [
    "Generative AI",
    "Data Science",
    "Machine Learning",
    "Cloud & DevOps",
    "Full Stack Web",
    "Cybersecurity",
    "Data Analytics",
    "Agentic AI",
    "MERN Stack",
    "LLM & RAG",
    "System Design",
    "DevOps & CI/CD",
];

export default function TechDomainStrip() {
    const row = [...DOMAINS, ...DOMAINS];
    return (
        <section
            className="tech-domain-strip"
            aria-label="Skills and domains you can learn"
            style={{
                padding: "20px 0 8px",
                background: `linear-gradient(180deg, rgba(248,250,252,0.6) 0%, ${T.surface} 100%)`,
                borderBottom: `1px solid ${T.cardBorder}`,
                overflow: "hidden",
            }}
        >
            <p
                className="tech-domain-strip__label"
                style={{
                    textAlign: "center",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: T.muted,
                    marginBottom: 14,
                }}
            >
                Build skills in high-demand technologies
            </p>
            <div className="marquee-container marquee-container--domains">
                <div className="marquee-track marquee-track--domains">
                    {row.map((label, i) => (
                        <span key={`${label}-${i}`} className="tech-domain-strip__chip">
                            {label}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
