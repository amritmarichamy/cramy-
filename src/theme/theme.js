// Cramy Design Tokens — User-Friendly "Bright White" Palette (Brand: Mint-Teal)
const T = {
    primary: "#0D9488",         // Deeper Teal for professional contrast
    secondary: "#6D28D9",       // Deeper Purple
    primaryLight: "#14B8A6",
    primaryDark: "#0F766E",
    bg: "#FFFFFF",              // Pure White Background
    /** Full-page wash (use with CSS .app-shell for gradient) */
    bgApp: "linear-gradient(180deg, #eef2f7 0%, #f8fafc 28%, #ffffff 58%, #f4f8fb 100%)",
    surface: "#F8FAFC",         // Light Slate Surface
    card: "#FFFFFF",            // White Cards
    cardBorder: "rgba(15, 23, 42, 0.06)", // Even subtler border
    text: "#0F172A",            // Deep Slate Text
    muted: "#475569",           // Slightly darker muted text (better contrast)
    accent: "#0D9488",
    warning: "#B45309",
    danger: "#B91C1C",
    success: "#047857",

    // Palette Duos
    cyan: "#0D9488",
    purple: "#6D28D9",
    pink: "#BE185D",
    indigo: "#4338CA",

    // ─── Uniform Gradient Presets (Professional & Subtle) ─────────────────────
    gradientPrimary: "linear-gradient(135deg, #0D9488, #6D28D9)",
    gradientCyan: "linear-gradient(135deg, #0D9488, #14B8A6)",
    gradientPurple: "linear-gradient(135deg, #6D28D9, #7C3AED)",
    gradientRainbow: "linear-gradient(90deg, #0D9488, #6D28D9, #0D9488)",
    gradientSunset: "linear-gradient(135deg, #C2410C, #B91C1C)",

    // Harmonized Category Colors (Retained for consistency)
    categoryColors: {
        "AI & ML": "#6D28D9",
        "Design": "#BE185D",
        "Cloud": "#0D9488",
        "Security": "#4338CA",
        "Data": "#4338CA",
        "Marketing": "#0D9488",
        "Hardware": "#0D9488",
        "Business": "#6D28D9",
        "Web": "#0D9488",
        "Programming": "#0D9488",
        "Science": "#6D28D9",
        "Social": "#6D28D9",
        "Language": "#0D9488",
        "Engineering": "#6D28D9",
        "Soft Skills": "#0D9488",
        "UI": "#6D28D9",
        "UI/UX": "#BE185D",
    },
};

export default T;
