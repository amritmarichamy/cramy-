/** Generic FAQs appended so every course detail shows at least `min` items. */
const GENERIC_FAQS = [
    {
        q: "How do I access course materials after enrolling?",
        a: "Once your enrollment is approved, open your learner dashboard. All modules, resources, and updates appear there for the duration of your program.",
    },
    {
        q: "Is there a certificate when I finish?",
        a: "Yes. You receive a Cramy certificate of completion after you meet the assessment and project requirements for your program.",
    },
    {
        q: "What if I need help during the course?",
        a: "You can ask mentors in live sessions, use the community channels, and raise a support ticket from your dashboard after you log in.",
    },
    {
        q: "Are classes live or recorded?",
        a: "Programs include live mentor sessions plus recorded lessons so you can revisit concepts and learn on a flexible schedule.",
    },
    {
        q: "What are the payment and refund policies?",
        a: "Fees and UPI details are shown at checkout. For refund or transfer questions, contact admissions through the contact page or your dashboard ticket.",
    },
    {
        q: "Will this help with jobs and interviews?",
        a: "Curricula are aligned with hiring needs; career resources include projects you can showcase and guidance common to placement-focused tracks.",
    },
];

export function mergeCourseFaqs(course, min = 6) {
    const existing = Array.isArray(course?.faqs) ? [...course.faqs] : [];
    const seen = new Set(existing.map((f) => String(f.q || "").trim().toLowerCase()));
    for (const g of GENERIC_FAQS) {
        if (existing.length >= min) break;
        const k = String(g.q || "").trim().toLowerCase();
        if (seen.has(k)) continue;
        seen.add(k);
        existing.push(g);
    }
    return existing;
}
