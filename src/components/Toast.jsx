import { useState, useEffect } from "react";
import T from "../theme/theme";

export default function Toast({ notifications = [], onRemove }) {
    return (
        <div style={{
            position: "fixed", top: 80, right: 20, zIndex: 3000,
            display: "flex", flexDirection: "column", gap: 12,
            maxWidth: 400, width: "calc(100% - 40px)",
        }}>
            {notifications.map(n => (
                <ToastItem key={n.id} notification={n} onRemove={onRemove} />
            ))}
        </div>
    );
}

function ToastItem({ notification, onRemove }) {
    const [visible, setVisible] = useState(false);
    const [exiting, setExiting] = useState(false);

    useEffect(() => {
        requestAnimationFrame(() => setVisible(true));
        const timer = setTimeout(() => {
            setExiting(true);
            setTimeout(() => onRemove(notification.id), 300);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    const typeConfig = {
        success: { bg: `${T.success}15`, border: T.success, icon: "✓", color: T.success },
        info: { bg: `${T.primary}12`, border: T.primary, icon: "ℹ", color: T.primary },
        warning: { bg: `${T.warning}15`, border: T.warning, icon: "⏳", color: T.warning },
    };

    const cfg = typeConfig[notification.type] || typeConfig.info;

    return (
        <div style={{
            background: T.card,
            border: `1px solid ${cfg.border}40`,
            borderLeft: `4px solid ${cfg.border}`,
            borderRadius: 16,
            padding: "16px 20px",
            display: "flex", alignItems: "flex-start", gap: 14,
            boxShadow: `0 10px 40px rgba(0,0,0,0.12), 0 0 20px ${cfg.border}10`,
            transform: visible && !exiting ? "translateX(0)" : "translateX(120%)",
            opacity: visible && !exiting ? 1 : 0,
            transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
            <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: cfg.bg, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, color: cfg.color, fontWeight: 700, flexShrink: 0,
                border: `1px solid ${cfg.border}25`,
            }}>
                {notification.type === "success" ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ) : notification.type === "warning" ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: T.text, marginBottom: 2 }}>{notification.title}</div>
                <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.5 }}>{notification.message}</div>
            </div>
            <button onClick={() => {
                setExiting(true);
                setTimeout(() => onRemove(notification.id), 300);
            }} style={{
                background: "none", border: "none", color: T.muted, cursor: "pointer",
                padding: 4, fontSize: 16, opacity: 0.5, flexShrink: 0,
            }}>✕</button>
        </div>
    );
}
