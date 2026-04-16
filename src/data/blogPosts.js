/** Thematic cover images (Unsplash) — one visual idea per article topic. */
const BG = (photoId) =>
    `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1200&h=675&q=80`;

/** Pexels CDN backup when Unsplash is blocked or slow. */
const PX = (id) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const BLOG_POSTS = [
    {
        slug: "how-to-pick-right-tech-bootcamp-2026",
        title: "How to Pick the Right Tech Bootcamp in 2026",
        coverImage: BG("photo-1524178232363-1fcb2a427432"),
        coverImageFallbacks: [PX(3184296), BG("photo-1517248135467-4c7ed7b6bb42")],
        excerpt:
            "A practical framework for comparing curricula, mentorship models, and placement support before you invest in a program.",
        datePublished: "2026-03-18",
        author: "Cramy Editorial",
        readMinutes: 7,
        tags: ["Career", "EdTech"],
        paragraphs: [
            "Choosing a bootcamp is less about brand hype and more about alignment with your goals. Start by listing the role you want in twelve months — whether that is full-stack developer, data analyst, or cloud engineer — and work backward from the job descriptions you see on hiring portals.",
            "Next, validate the curriculum against real projects. Ask for sample syllabi and check whether you will ship portfolio work you can discuss in interviews. Mentor access and cohort size matter: smaller groups with office hours tend to outperform purely async video libraries for career switchers.",
            "Finally, read the fine print on placement support. A strong program documents hiring partnerships, mock interviews, and alumni outcomes. At Cramy we combine live mentorship with project reviews so you are not learning in isolation.",
        ],
    },
    {
        slug: "ai-skills-employers-want-this-year",
        title: "AI Skills Employers Want This Year (Beyond ChatGPT)",
        coverImage: BG("photo-1677442135703-1787eea5ce01"),
        coverImageFallbacks: [PX(8386440), BG("photo-1620712943543-190cc605a44e")],
        excerpt:
            "From prompt engineering fundamentals to evaluating model outputs — what hiring managers actually test for on AI teams.",
        datePublished: "2026-02-04",
        author: "Cramy Editorial",
        readMinutes: 6,
        tags: ["AI & ML", "Hiring"],
        paragraphs: [
            "Generative AI has normalized tools like large language models, but enterprises still hire for fundamentals: data hygiene, evaluation metrics, and responsible deployment. Expect interview loops to include debugging a pipeline or interpreting precision–recall tradeoffs, not only writing prompts.",
            "If you are upskilling, prioritize Python, vector retrieval patterns, and monitoring for drift. Small proof-of-concept projects that show measurable business impact beat certificates with no artifact.",
            "Cramy learners build end-to-end labs that mirror production constraints — something you can articulate clearly on your resume and in behavioral interviews.",
        ],
    },
    {
        slug: "from-self-taught-to-job-ready-portfolio",
        title: "From Self-Taught to Job-Ready: Building a Portfolio That Gets Callbacks",
        coverImage: BG("photo-1460925895917-afdab827c52f"),
        coverImageFallbacks: [PX(3861969), BG("photo-1498050108023-c5249f4df085")],
        excerpt:
            "Structure your GitHub and case studies so recruiters see ownership, impact, and clarity in under two minutes.",
        datePublished: "2026-01-21",
        author: "Cramy Editorial",
        readMinutes: 8,
        tags: ["Web", "Career"],
        paragraphs: [
            "Recruiters skim. Lead each project with a one-line outcome (\"Cut report latency by 40%\") and link to a live demo when possible. Your README should explain constraints, architecture, and what you would improve next.",
            "Use screenshots and short Loom walkthroughs for complex UIs. For backend work, document API contracts and test coverage decisions.",
            "Pair your portfolio with a concise narrative in interviews: problem, your role, stack, result. Consistency across resume, LinkedIn, and GitHub reduces friction for hiring teams.",
        ],
    },
    {
        slug: "cybersecurity-career-paths-for-beginners",
        title: "Cybersecurity Career Paths That Still Make Sense for Beginners",
        coverImage: BG("photo-1550751827-4bd374c3f58b"),
        coverImageFallbacks: [PX(60504), BG("photo-1563013544-824ae1b704d3")],
        excerpt:
            "Blue team, GRC, and app security — a realistic map if you are entering the field without prior IT experience.",
        datePublished: "2025-12-09",
        author: "Cramy Editorial",
        readMinutes: 9,
        tags: ["Security", "Career"],
        paragraphs: [
            "Security is broad. Beginners often succeed faster when they pick a lane: defensive operations (SOC), application security reviews, or compliance-oriented governance roles. Each has different entry certifications and day-to-day rhythms.",
            "Hands-on labs beat passive reading. Build comfort with networking basics, Linux, and logging before diving into exploit development. Hiring managers look for structured thinking and communication as much as tool familiarity.",
            "Cramy's security track emphasizes repeatable methodologies so you can articulate how you would respond to incidents in a real enterprise environment.",
        ],
    },
    {
        slug: "why-mentorship-beats-passive-video-courses",
        title: "Why Mentorship Still Beats Passive Video-Only Courses",
        coverImage: BG("photo-1522202176988-66270c2a1553"),
        coverImageFallbacks: [PX(3184338), BG("photo-1515378791036-0648a3ef77b2")],
        excerpt:
            "Accountability, personalized feedback, and interview storytelling — what synchronous guidance unlocks for adult learners.",
        datePublished: "2025-11-02",
        author: "Cramy Editorial",
        readMinutes: 5,
        tags: ["EdTech", "Learning"],
        paragraphs: [
            "Adult learners juggle jobs and family. Pre-recorded content is flexible, but without feedback loops, misconceptions compound. Short checkpoints with a mentor catch gaps early and keep motivation high.",
            "Storytelling for interviews benefits from rehearsal. Mentors who have hired before can stress-test your project narratives and help you frame failures as learning, which is difficult to automate.",
            "Cramy blends structured content with human review so you are not guessing whether your solution meets industry expectations.",
        ],
    },
];

export function getAllBlogPosts() {
    return [...BLOG_POSTS].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
}

export function getBlogPostBySlug(slug) {
    return BLOG_POSTS.find((p) => p.slug === slug) || null;
}

export default BLOG_POSTS;
