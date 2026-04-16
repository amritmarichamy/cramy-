import { useState, useEffect, useMemo } from "react";

/**
 * Tries each URL in order when the previous image fails to load (broken CDN, blocking, etc.).
 */
export default function ResilientImg({ urls, alt, onExhausted, style, className, ...rest }) {
    const list = useMemo(() => {
        const raw = Array.isArray(urls) ? urls : urls ? [urls] : [];
        return [...new Set(raw.map((u) => (typeof u === "string" ? u.trim() : "")).filter(Boolean))];
    }, [urls]);

    const [idx, setIdx] = useState(0);

    useEffect(() => {
        setIdx(0);
    }, [list.join("|")]);

    useEffect(() => {
        if (list.length === 0) onExhausted?.();
    }, [list.length, onExhausted]);

    if (list.length === 0 || idx >= list.length) return null;

    return (
        <img
            {...rest}
            alt={alt}
            src={list[idx]}
            decoding="async"
            referrerPolicy="no-referrer"
            style={style}
            className={className}
            onError={() => {
                setIdx((prev) => {
                    const next = prev + 1;
                    if (next >= list.length) queueMicrotask(() => onExhausted?.());
                    return next;
                });
            }}
        />
    );
}
