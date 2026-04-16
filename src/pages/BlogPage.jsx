import { useEffect, useState } from "react";
import T from "../theme/theme";
import Tag from "../components/Tag";
import Btn from "../components/Btn";
import { getAllBlogPosts, getBlogPostBySlug } from "../data/blogPosts";
import { applyPageSEO } from "../utils/seo";
import useScrollReveal from "../hooks/useScrollReveal";
import ResilientImg from "../components/ResilientImg";
import { getBlogCoverImageUrls } from "../utils/blogCoverImages";

export default function BlogPage({ setPage }) {
    const [slug, setSlug] = useState(null);
    const listRef = useScrollReveal({ threshold: 0.05 });
    const posts = getAllBlogPosts();
    const active = slug ? getBlogPostBySlug(slug) : null;

    useEffect(() => {
        if (active) {
            const coverUrls = getBlogCoverImageUrls(active);
            applyPageSEO({
                title: `${active.title} | Cramy Blog`,
                description: active.excerpt,
                path: `/blog/${active.slug}`,
                image: coverUrls[0] || active.coverImage,
            });
        } else {
            applyPageSEO({
                title: "Blog — career tips, tech skills & learning | Cramy",
                description:
                    "Articles on bootcamps, AI and data careers, cybersecurity, portfolios, and effective learning from the Cramy team.",
                path: "/blog",
            });
        }
    }, [active, slug]);

    const formatDate = (iso) =>
        new Date(iso + "T12:00:00").toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });

    if (active) {
        const activeCoverUrls = getBlogCoverImageUrls(active);
        return (
            <div className="responsive-section" style={{ paddingTop: 132, maxWidth: 760, margin: "0 auto", paddingBottom: 80 }}>
                <nav aria-label="Breadcrumb" style={{ marginBottom: 20 }}>
                    <ol style={{ display: "flex", flexWrap: "wrap", gap: 8, listStyle: "none", fontSize: 14, color: T.muted }}>
                        <li>
                            <button
                                type="button"
                                onClick={() => setPage("home")}
                                style={{ background: "none", border: "none", color: T.primary, cursor: "pointer", fontWeight: 700 }}
                            >
                                Home
                            </button>
                        </li>
                        <li aria-hidden>/</li>
                        <li>
                            <button
                                type="button"
                                onClick={() => setSlug(null)}
                                style={{ background: "none", border: "none", color: T.primary, cursor: "pointer", fontWeight: 700 }}
                            >
                                Blog
                            </button>
                        </li>
                        <li aria-hidden>/</li>
                        <li style={{ color: T.text, fontWeight: 600 }}>{active.title}</li>
                    </ol>
                </nav>

                <article itemScope itemType="https://schema.org/BlogPosting">
                    <meta itemProp="datePublished" content={active.datePublished} />
                    <meta itemProp="author" content={active.author} />
                    {activeCoverUrls.length > 0 && (
                        <div
                            style={{
                                borderRadius: 16,
                                overflow: "hidden",
                                marginBottom: 24,
                                aspectRatio: "16 / 9",
                                border: `1px solid ${T.cardBorder}`,
                                boxShadow: "0 12px 40px rgba(15, 23, 42, 0.08)",
                            }}
                        >
                            <ResilientImg
                                itemProp="image"
                                urls={activeCoverUrls}
                                alt={`Illustration for the article: ${active.title}`}
                                width={1200}
                                height={675}
                                loading="eager"
                                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                            />
                        </div>
                    )}
                    <header style={{ marginBottom: 28 }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
                            {active.tags.map((t) => (
                                <Tag key={t} color={T.primary}>
                                    {t}
                                </Tag>
                            ))}
                        </div>
                        <h1 className="page-hero__title" itemProp="headline" style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, lineHeight: 1.15, marginBottom: 12 }}>
                            {active.title}
                        </h1>
                        <p style={{ color: T.muted, fontSize: 15 }}>
                            <time dateTime={active.datePublished}>{formatDate(active.datePublished)}</time>
                            <span aria-hidden> · </span>
                            <span itemProp="author" itemScope itemType="https://schema.org/Person">
                                <span itemProp="name">{active.author}</span>
                            </span>
                            <span aria-hidden> · </span>
                            {active.readMinutes} min read
                        </p>
                    </header>
                    <div itemProp="articleBody" style={{ fontSize: 17, lineHeight: 1.75, color: T.text }}>
                        {active.paragraphs.map((p, i) => (
                            <p key={i} style={{ marginBottom: 20 }}>
                                {p}
                            </p>
                        ))}
                    </div>
                    <footer style={{ marginTop: 36, paddingTop: 24, borderTop: `1px solid ${T.cardBorder}` }}>
                        <Btn variant="outline" onClick={() => setSlug(null)}>
                            ← All articles
                        </Btn>
                    </footer>
                </article>
            </div>
        );
    }

    return (
        <div className="responsive-section" style={{ paddingTop: 132, maxWidth: 1000, margin: "0 auto", paddingBottom: 80 }}>
            <header ref={listRef} className="reveal" style={{ textAlign: "center", marginBottom: 44, maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
                <Tag color={T.secondary}>Insights</Tag>
                <h1 className="page-hero__title" style={{ fontSize: "clamp(32px, 4.5vw, 44px)", fontWeight: 800, margin: "16px 0 12px" }}>
                    Cramy <span className="gradient-text">Blog</span>
                </h1>
                <p style={{ color: T.muted, fontSize: 16, lineHeight: 1.65 }}>
                    Career tips, skill maps, and learning science — short reads to help you choose the right program and grow faster.
                </p>
            </header>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                    gap: 24,
                }}
            >
                {posts.map((post) => (
                    <article
                        key={post.slug}
                        style={{
                            background: T.card,
                            border: `1px solid ${T.cardBorder}`,
                            borderRadius: 20,
                            padding: 0,
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            boxShadow: "0 4px 20px rgba(15, 23, 42, 0.05)",
                            transition: "transform 0.25s ease, box-shadow 0.25s ease",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-4px)";
                            e.currentTarget.style.boxShadow = "0 12px 32px rgba(15, 23, 42, 0.1)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "";
                            e.currentTarget.style.boxShadow = "0 4px 20px rgba(15, 23, 42, 0.05)";
                        }}
                    >
                        {getBlogCoverImageUrls(post).length > 0 && (
                            <div style={{ aspectRatio: "16 / 10", overflow: "hidden", background: T.surface }}>
                                <ResilientImg
                                    urls={getBlogCoverImageUrls(post)}
                                    alt={`${post.title} — blog cover image`}
                                    width={640}
                                    height={400}
                                    loading="lazy"
                                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                                />
                            </div>
                        )}
                        <div style={{ padding: 24, display: "flex", flexDirection: "column", flex: 1 }}>
                        <time dateTime={post.datePublished} style={{ fontSize: 12, color: T.muted, fontWeight: 700 }}>
                            {formatDate(post.datePublished)}
                        </time>
                        <h2 style={{ fontSize: 20, fontWeight: 800, margin: "12px 0 10px", lineHeight: 1.3 }}>
                            <button
                                type="button"
                                onClick={() => {
                                    setSlug(post.slug);
                                    window.scrollTo({ top: 0, behavior: "auto" });
                                }}
                                style={{
                                    background: "none",
                                    border: "none",
                                    padding: 0,
                                    cursor: "pointer",
                                    textAlign: "left",
                                    color: T.text,
                                    font: "inherit",
                                }}
                            >
                                {post.title}
                            </button>
                        </h2>
                        <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.6, flex: 1, marginBottom: 16 }}>
                            {post.excerpt}
                        </p>
                        <Btn
                            size="sm"
                            variant="outline"
                            onClick={() => {
                                setSlug(post.slug);
                                window.scrollTo({ top: 0, behavior: "auto" });
                            }}
                        >
                            Read article
                        </Btn>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
