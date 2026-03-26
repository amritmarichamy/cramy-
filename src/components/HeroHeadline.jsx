import { useState, useEffect, useCallback } from "react";

const ROTATION_MS = 3400;

/** Paired rotating words + correct verb (skills… shape / craft… shapes) */
const PAIRS = [
    { a: "skills", b: "future", verb: "shape" },
    { a: "craft", b: "career", verb: "shapes" },
    { a: "code", b: "growth", verb: "shapes" },
    { a: "edge", b: "impact", verb: "shapes" },
];

export default function HeroHeadline() {
    const [index, setIndex] = useState(0);
    const [reduceMotion, setReduceMotion] = useState(
        () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const tick = useCallback(() => {
        setIndex((i) => (i + 1) % PAIRS.length);
    }, []);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const onChange = () => setReduceMotion(mq.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    useEffect(() => {
        if (reduceMotion) return undefined;
        const id = setInterval(tick, ROTATION_MS);
        return () => clearInterval(id);
    }, [reduceMotion, tick]);

    const i = reduceMotion ? 0 : index;
    const { a, b, verb } = PAIRS[i];

    return (
        <div className="hero-headline-visual">
            <div className="hero-headline-visual__orbit" aria-hidden />
            <h1 className="hero-headline-dynamic">
                <span className="hero-headline-line">
                    <span className="hero-headline-dynamic__muted">Master the </span>
                    <span key={a} className="hero-word-slot__text hero-word-slot__text--a">
                        {a}
                    </span>
                    <span className="hero-headline-dynamic__muted"> that</span>
                </span>
                <span className="hero-headline-line">
                    <span className="hero-headline-dynamic__muted">{verb} the </span>
                    <span key={b} className="hero-word-slot__text hero-word-slot__text--b">
                        {b}
                    </span>
                    <span className="hero-headline-dynamic__muted">.</span>
                </span>
            </h1>
        </div>
    );
}
