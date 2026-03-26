import { useEffect, useRef } from 'react';

/**
 * Custom hook for scroll-triggered reveal animations.
 * Adds '.revealed' class when element enters viewport.
 * 
 * @param {Object} options
 * @param {number} options.threshold - IntersectionObserver threshold (0-1)
 * @param {string} options.rootMargin - IntersectionObserver root margin
 * @param {boolean} options.once - Only trigger once (default: true)
 * @returns {React.RefObject} ref - Attach this ref to the container element
 */
export default function useScrollReveal({
    threshold = 0.08,
    // Positive bottom margin makes above-the-fold content intersect on first paint (negative margins delay reveal and caused “empty” sections).
    rootMargin = '0px 0px 120px 0px',
    once = true
} = {}) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const revealIfVisible = () => {
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) {
                el.classList.add('revealed');
                return true;
            }
            return false;
        };

        if (revealIfVisible() && once) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('revealed');
                    if (once) observer.unobserve(el);
                } else if (!once) {
                    el.classList.remove('revealed');
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, rootMargin, once]);

    return ref;
}

/**
 * Hook that observes ALL children of a container for staggered reveals.
 * Children with `.reveal-item` class get `.revealed` added when visible.
 */
export function useStaggerReveal({
    threshold = 0.05,
    // Expand root downward so sections become “visible” to the observer before they look blank.
    rootMargin = '0px 0px 200px 0px',
    staggerDelay = 120,
} = {}) {
    const ref = useRef(null);

    useEffect(() => {
        const container = ref.current;
        if (!container) return;

        const items = container.querySelectorAll('.reveal-item');
        if (!items.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const index = Array.from(items).indexOf(el);
                        setTimeout(() => {
                            el.classList.add('revealed');
                        }, index * staggerDelay);
                        observer.unobserve(el);
                    }
                });
            },
            { threshold, rootMargin }
        );

        items.forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, [threshold, rootMargin, staggerDelay]);

    return ref;
}
