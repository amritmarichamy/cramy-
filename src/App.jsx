import { useState, useEffect, useRef } from "react";
import CareerEnquiryModal from "./components/CareerEnquiryModal";
import T from "./theme/theme";
import DEFAULT_COURSES from "./data/courses";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import PaymentModal from "./components/PaymentModal";
import Toast from "./components/Toast";
import FloatingHelpCTA from "./components/FloatingHelpCTA";
import { API } from "./config/api";
import { applyPageSEO } from "./utils/seo";
import { withCourseImage } from "./utils/ensureCourseImage";

export { API };

export default function App() {
    const [page, setPage] = useState("home");
    const [user, setUser] = useState(null);
    const [courses, setCourses] = useState(() => DEFAULT_COURSES.map(withCourseImage));
    const [enrolledIds, setEnrolledIds] = useState([]);
    const enrolledIdsRef = useRef([]);
    const [pendingCourse, setPendingCourse] = useState(null);
    const [pendingRequests, setPendingRequests] = useState([]);
    const [users, setUsers] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [careerModalOpen, setCareerModalOpen] = useState(false);

    const addNotification = (type, title, message) => {
        const id = Date.now() + Math.random();
        setNotifications(prev => [...prev, { id, type, title, message }]);
    };

    const removeNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    // Load session + data from backend
    useEffect(() => {
        const loadData = async () => {
            try {
                // 1. Load courses (Merge Backend overrides with Defaults)
                try {
                    const cRes = await fetch(`${API}/courses`);
                    const cData = await cRes.json();
                    if (cData.success && cData.courses && cData.courses.length > 0) {
                        // Merge: backend courses override defaults by ID, keep all defaults
                        const backendMap = {};
                        cData.courses.forEach(c => { backendMap[c.id] = c; });
                        const merged = DEFAULT_COURSES.map((dc) => {
                            const b = backendMap[dc.id];
                            if (!b) return withCourseImage(dc);
                            // Prefer catalog `image` (reliable URLs); server may omit or use broken paths.
                            const mergedCourse = {
                                ...dc,
                                ...b,
                                gallery: b.gallery ?? dc.gallery,
                                image: dc.image,
                            };
                            return withCourseImage(mergedCourse);
                        });
                        // Add any backend-only courses (new courses added via admin)
                        const defaultIds = new Set(DEFAULT_COURSES.map(c => c.id));
                        const extraCourses = cData.courses.filter(c => {
                            if (defaultIds.has(c.id)) return false;
                            const n = (c.name || "").trim().toUpperCase();
                            return n !== "DEMO" && n !== "DEMO COURSE";
                        });
                        setCourses([...merged, ...extraCourses.map(withCourseImage)]);
                    } else {
                        setCourses(DEFAULT_COURSES.map(withCourseImage));
                    }
                } catch (e) {
                    console.error("Error fetching courses:", e);
                    setCourses(DEFAULT_COURSES.map(withCourseImage));
                }

                // 2. Restore user session from localStorage
                const u = await window.storage.get("cramy_user");
                if (u) {
                    const parsedUser = JSON.parse(u.value);
                    setUser(parsedUser);

                    // Load enrollments from backend
                    try {
                        const eRes = await fetch(`${API}/enrollments/${encodeURIComponent(parsedUser.email)}`);
                        const eData = await eRes.json();
                        if (eData.success) { enrolledIdsRef.current = eData.enrolledIds; setEnrolledIds(eData.enrolledIds); }
                    } catch (e) { console.error("Error fetching enrollments:", e); }
                }

                // Restore page
                const p = await window.storage.get("cramy_page");
                if (p) setPage(p.value);

                // Load pending requests from backend
                try {
                    const prRes = await fetch(`${API}/pending-requests`);
                    const prData = await prRes.json();
                    if (prData.success) setPendingRequests(prData.requests);
                } catch (e) { console.error("Error fetching pending requests:", e); }

                // Load users from backend
                try {
                    const uRes = await fetch(`${API}/users`);
                    const uData = await uRes.json();
                    if (uData.success) setUsers(uData.users);
                } catch (e) { console.error("Error fetching users:", e); }

                // Merge course brochures (Already in courses if loaded from backend, but defensive merge)
                try {
                    const bRes = await fetch(`${API}/course-brochures`);
                    const bData = await bRes.json();
                    if (bData.success && bData.brochures) {
                        setCourses(prev => prev.map(c => ({
                            ...c,
                            brochureUrl: bData.brochures[c.id] || c.brochureUrl
                        })));
                    }
                } catch (e) { console.error("Error fetching brochures:", e); }

            } catch (e) {
                console.error("Error loading session data:", e);
                addNotification("err", "Backend Connection Error", "Could not reach the server at http://localhost:5001. Please make sure the backend is running.");
            }
        };
        loadData();
    }, []);

    useEffect(() => {
        const seo = {
            home: {
                title: "Cramy — Premium EdTech | AI, Data Science & Web Development Courses",
                description:
                    "India's premium online skill academy: AI, data science, full-stack web dev, cloud & cybersecurity. Mentor-led programs, live projects, and placement support. Start your career upgrade with Cramy.",
                path: "/",
            },
            courses: {
                title: "Online courses — AI, cloud, cybersecurity & more | Cramy",
                description:
                    "Browse 22+ professional online courses at Cramy: Artificial Intelligence, Data Science, Full Stack Development, Cloud, Cyber Security, and soft skills. Enroll for mentor-led certification programs.",
                path: "/courses",
            },
            services: {
                title: "Learning services & career support | Cramy",
                description:
                    "Cramy learning services: 1-on-1 mentorship, industry projects, resume reviews, and placement assistance. See how we support your career transformation.",
                path: "/services",
            },
            about: {
                title: "About Cramy — our mission & team",
                description:
                    "Learn about Cramy, India's emerging premium EdTech platform: our vision, founder story, and commitment to accessible, industry-aligned education.",
                path: "/about",
            },
            contact: {
                title: "Contact Cramy — admissions & support",
                description:
                    "Contact Cramy for course admissions, enterprise training, or support. Speak with our team about the right program for your goals.",
                path: "/contact",
            },
            login: {
                title: "Sign in | Cramy learner account",
                description: "Sign in to your Cramy account to enroll in courses, track progress, and manage your learning.",
                path: "/login",
            },
            admin: {
                title: "Admin dashboard | Cramy",
                description: "Cramy administration and course management.",
                path: "/admin",
            },
            userDash: {
                title: "My learning dashboard | Cramy",
                description: "Your Cramy learner dashboard: enrolled courses, progress, and program details.",
                path: "/dashboard",
            },
        };
        if (page === "blog") return;
        const cfg = seo[page] || seo.home;
        applyPageSEO(cfg);
    }, [page]);

    /** Welcome career enquiry — opens once per app load on public pages */
    const careerPromptRef = useRef(false);
    useEffect(() => {
        if (!["home", "courses", "services", "about", "contact", "blog"].includes(page)) return;
        if (careerPromptRef.current) return;
        careerPromptRef.current = true;
        const t = window.setTimeout(() => setCareerModalOpen(true), 1100);
        return () => window.clearTimeout(t);
    }, [page]);

    useEffect(() => {
        const savePage = async () => {
            try { await window.storage.set("cramy_page", page); } catch (e) { }
        };
        savePage();
    }, [page]);

    const handleEnroll = (id) => {
        if (!user) { setPage("login"); return; }
        if (enrolledIds.includes(id)) return;

        const course = courses.find(c => c.id === id);
        setPendingCourse(course);
    };

    const confirmPayment = async (paymentDetail) => {
        if (!pendingCourse || !user) return;

        const paid = paymentDetail?.amount ?? pendingCourse.price;
        const request = {
            userEmail: user.email,
            userName: user.name || user.email.split("@")[0],
            courseId: pendingCourse.id,
            courseName: pendingCourse.name,
            amount: paid,
            couponCode: paymentDetail?.couponCode || null,
            baseAmount: paymentDetail?.baseAmount ?? pendingCourse.price,
        };

        try {
            const res = await fetch(`${API}/pending-requests`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(request),
            });
            const data = await res.json();
            if (data.success) {
                setPendingRequests(prev => [...prev, data.request]);
                if (data.enrolledIds) { enrolledIdsRef.current = data.enrolledIds; setEnrolledIds(data.enrolledIds); }

                setPendingCourse(null);
                addNotification("warning", "Request Submitted", `Your enrollment for ${pendingCourse.name} is awaiting admin approval.`);
                // alert(`Welcome to ${pendingCourse.name}! Your enrollment is confirmed. You can start learning immediately.`);
                // setPage("userDash");
            }
        } catch (e) {
            console.error("Error submitting payment request:", e);
            alert("Connection error. Please try again.");
            setPendingCourse(null);
        }
    };

    const logout = async () => {
        try { 
            await window.storage.remove("cramy_user"); 
            await window.storage.remove("cramy_page");
        } catch (e) { console.error("Logout error:", e); }
        setUser(null);
        setPage("home");
    };

    // Refresh pending requests & enrollments periodically (Optimized)
    useEffect(() => {
        if (!user) return;

        const interval = setInterval(async () => {
            try {
                const prRes = await fetch(`${API}/pending-requests`);
                const prData = await prRes.json();
                if (prData.success) setPendingRequests(prData.requests);

                const eRes = await fetch(`${API}/enrollments/${encodeURIComponent(user.email)}`);
                const eData = await eRes.json();
                if (eData.success) {
                    // Detect newly approved courses using ref for latest value
                    const newIds = eData.enrolledIds.filter(id => !enrolledIdsRef.current.includes(id));
                    if (newIds.length > 0) {
                        newIds.forEach(id => {
                            const course = courses.find(c => c.id === id);
                            addNotification("success", "Enrollment Approved! \ud83c\udf89", `You now have access to ${course?.name || "your course"}. Start learning now!`);
                        });
                    }
                    enrolledIdsRef.current = eData.enrolledIds;
                    setEnrolledIds(eData.enrolledIds);
                }
            } catch (e) { }
        }, 5000); // 5s polling for better responsiveness

        return () => clearInterval(interval);
    }, [user]);

    const publicPages = ["home", "courses", "services", "about", "contact", "blog"];
    const showNav = page !== "login";
    const showFooter = publicPages.includes(page);

    return (
        <div className="app-shell" style={{ minHeight: "100vh", color: T.text }}>
            {showNav && (
                <NavBar
                    page={page}
                    setPage={setPage}
                    user={user}
                    onLogout={logout}
                    onOpenCareerEnquiry={() => setCareerModalOpen(true)}
                    courses={courses}
                />
            )}

            <main id="main-content">
                {page === "login" && <LoginPage setPage={setPage} setUser={setUser} />}
                {page === "home" && (
                    <HomePage
                        setPage={setPage}
                        courses={courses}
                        enrolledIds={enrolledIds}
                        onEnroll={handleEnroll}
                    />
                )}
                {page === "blog" && <BlogPage setPage={setPage} />}
                {page === "courses" && (
                    <CoursesPage
                        courses={courses}
                        user={user}
                        setPage={setPage}
                        enrolledIds={enrolledIds}
                        onEnroll={handleEnroll}
                        pendingRequests={pendingRequests}
                    />
                )}
                {page === "services" && <ServicesPage setPage={setPage} />}
                {page === "about" && <AboutPage setPage={setPage} />}
                {page === "contact" && <ContactPage />}
                {page === "admin" && user?.role === "admin" && (
                    <AdminDashboard
                        courses={courses}
                        setCourses={setCourses}
                        pendingRequests={pendingRequests}
                        setPendingRequests={setPendingRequests}
                        users={users}
                        setEnrolledIds={setEnrolledIds}
                        user={user}
                        setPage={setPage}
                    />
                )}
                {page === "userDash" && user && (
                    <UserDashboard
                        courses={courses}
                        enrolledIds={enrolledIds}
                        pendingRequests={pendingRequests}
                        user={user}
                        setPage={setPage}
                    />
                )}
                {page === "admin" && !user && (
                    <div style={{ textAlign: "center", padding: 100, color: T.muted }}>
                        Access denied. Please log in as admin.
                    </div>
                )}
            </main>

            {showFooter && <Footer setPage={setPage} />}
            {showFooter && <FloatingHelpCTA onCareerEnquiry={() => setCareerModalOpen(true)} />}

            <CareerEnquiryModal open={careerModalOpen} onClose={() => setCareerModalOpen(false)} />

            {pendingCourse && (
                <PaymentModal
                    course={pendingCourse}
                    onConfirm={confirmPayment}
                    onCancel={() => setPendingCourse(null)}
                    onGoToDashboard={() => setPage("userDash")}
                />
            )}

            <Toast notifications={notifications} onRemove={removeNotification} />
        </div>
    );
}
