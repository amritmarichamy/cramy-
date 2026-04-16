import T from "../theme/theme";
import Tag from "./Tag";

const PHASES = [
    {
        phase: "01",
        title: "Onboarding And Foundation",
        weeks: "Weeks 1–3",
        detail: "Skill baseline, roadmap, and mentor match so every session builds on the last.",
    },
    {
        phase: "02",
        title: "Live classes & labs",
        weeks: "Weeks 4–10",
        detail: "Interactive teaching plus guided labs—no endless recorded-only playlists.",
    },
    {
        phase: "03",
        title: "Industry projects",
        weeks: "Weeks 11–14",
        detail: "Portfolio work you can explain in interviews, aligned to real job expectations.",
    },
    {
        phase: "04",
        title: "Career sprint",
        weeks: "Ongoing",
        detail: "Resume polish, mock interviews, and referrals through our hiring partner network.",
    },
];

export default function ProgramTimeline() {
    return (
        <section className="responsive-section program-timeline-section" aria-labelledby="program-timeline-heading">
            <div className="program-timeline__inner">
                <div className="program-timeline__header reveal-item">
                    <Tag color={T.primary} className="tag--shimmer">Your journey</Tag>
                    <h2 id="program-timeline-heading" className="section-title">
                        A clear <span className="gradient-text">timeline</span>, not a black box
                    </h2>
                    <p className="section-sub">
                        Know what happens week by week—from first class to interview-ready projects.
                    </p>
                </div>
                <ol className="program-timeline__list">
                    {PHASES.map((p, i) => (
                        <li key={p.phase} className={`program-timeline__item reveal-item program-timeline__item--${i % 2 === 0 ? "teal" : "purple"}`}>
                            <div className="program-timeline__marker" aria-hidden>
                                <span className="program-timeline__phase">{p.phase}</span>
                            </div>
                            <div className="program-timeline__card">
                                <p className="program-timeline__weeks">{p.weeks}</p>
                                <h3 className="program-timeline__title">{p.title}</h3>
                                <p className="program-timeline__detail">{p.detail}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
