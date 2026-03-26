import { useState, useEffect, useRef } from 'react';

/**
 * Animated counter that counts up from 0 to `end` when scrolled into view.
 * 
 * @param {Object} props
 * @param {number} props.end - Final number to count to
 * @param {string} props.prefix - Text before the number (e.g., "₹")
 * @param {string} props.suffix - Text after the number (e.g., "+", "%")
 * @param {number} props.duration - Animation duration in ms (default: 2000)
 * @param {Object} props.style - Additional styles
 */
export default function AnimatedCounter({ end, prefix = '', suffix = '', duration = 2000, style = {} }) {
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasStarted) {
                    setHasStarted(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.3 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [hasStarted]);

    useEffect(() => {
        if (!hasStarted) return;

        let startTime = null;
        let animationFrame;

        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Ease-out cubic for smooth deceleration
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(step);
            } else {
                setCount(end);
            }
        };

        animationFrame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(animationFrame);
    }, [hasStarted, end, duration]);

    const formatted = typeof end === 'number' && end >= 1000
        ? count.toLocaleString()
        : count;

    return (
        <span ref={ref} style={style}>
            {prefix}{formatted}{suffix}
        </span>
    );
}
