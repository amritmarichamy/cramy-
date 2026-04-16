/** Matches `Logo.jsx` — shown on every course photo for consistent branding. */
export const COMPANY_LOGO_SRC = "/assets/logo.png";

/**
 * Corner badge with the company logo over course imagery (cards, showcase, detail hero).
 */
export default function CourseMediaBrandMark({ variant = "card" }) {
    const pack =
        variant === "hero"
            ? { logoH: 38, pad: "8px 14px", bottom: 16, right: 16 }
            : variant === "showcase"
              ? { logoH: 26, pad: "5px 9px", bottom: 10, right: 10 }
              : { logoH: 30, pad: "6px 11px", bottom: 12, right: 12 };

    return (
        <div
            className="course-media-brand-mark"
            aria-hidden
            style={{
                position: "absolute",
                bottom: pack.bottom,
                right: pack.right,
                zIndex: 4,
                pointerEvents: "none",
                padding: pack.pad,
                borderRadius: 12,
                background: "rgba(255, 255, 255, 0.92)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.65)",
                boxShadow: "0 2px 14px rgba(0, 0, 0, 0.16)",
            }}
        >
            <img
                src={COMPANY_LOGO_SRC}
                alt=""
                height={pack.logoH}
                style={{
                    height: pack.logoH,
                    width: "auto",
                    maxWidth: 128,
                    display: "block",
                    objectFit: "contain",
                }}
            />
        </div>
    );
}
