import T from "../theme/theme";
import Btn from "./Btn";

const ROWS = [
    {
        label: "Live learning",
        cramy: "Live classes + guided labs every week",
        other: "Mostly recorded videos, few live doubts",
    },
    {
        label: "Mentorship",
        cramy: "1:1 mentor checkpoints & career reviews",
        other: "Group-only or forum support",
    },
    {
        label: "Projects",
        cramy: "Industry-style portfolios you can defend",
        other: "Toy demos that don’t impress recruiters",
    },
    {
        label: "Placement help",
        cramy: "Interview prep, referrals & partner network",
        other: "Generic job links, limited follow-up",
    },
];

function Check() {
    return (
        <span className="home-compare__mark home-compare__mark--yes" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
            </svg>
        </span>
    );
}

function Cross() {
    return (
        <span className="home-compare__mark home-compare__mark--no" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
        </span>
    );
}

export default function HomeComparison({ setPage }) {
    return (
        <section className="responsive-section home-compare-section">
            <div className="home-compare__inner">
                <div className="home-compare__header reveal-item">
                    <span className="home-compare__eyebrow" style={{ color: T.primary }}>
                        Transparent choice
                    </span>
                    <h2 className="section-title">
                        Cramy vs <span className="gradient-text">typical</span> online courses
                    </h2>
                    <p className="section-sub" style={{ marginBottom: 0 }}>
                        See what you actually get before you invest months of your career.
                    </p>
                </div>

                <div className="home-compare__table-wrap reveal-item">
                    <div className="home-compare__table" role="table" aria-label="Comparison of Cramy and typical courses">
                        <div className="home-compare__row home-compare__row--head" role="row">
                            <div className="home-compare__cell home-compare__cell--label" role="columnheader" />
                            <div className="home-compare__cell home-compare__cell--cramy" role="columnheader">
                                <span className="home-compare__brand">Cramy</span>
                            </div>
                            <div className="home-compare__cell home-compare__cell--other" role="columnheader">
                                Typical recorded courses
                            </div>
                        </div>
                        {ROWS.map((r) => (
                            <div className="home-compare__row" role="row" key={r.label}>
                                <div className="home-compare__cell home-compare__cell--label" role="rowheader">
                                    {r.label}
                                </div>
                                <div className="home-compare__cell home-compare__cell--cramy" role="cell">
                                    <Check />
                                    <span>{r.cramy}</span>
                                </div>
                                <div className="home-compare__cell home-compare__cell--other" role="cell">
                                    <Cross />
                                    <span>{r.other}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="home-compare__cta reveal-item">
                    <Btn size="lg" onClick={() => setPage("contact")}>
                        Get a free career roadmap call
                    </Btn>
                    <button type="button" className="home-compare__link" onClick={() => setPage("courses")} style={{ color: T.primary }}>
                        Compare programs →
                    </button>
                </div>
            </div>
        </section>
    );
}
