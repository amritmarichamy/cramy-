import { useState, useEffect, useCallback } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const T = {
  primary: "#00C896",
  primaryDark: "#00A07A",
  primaryLight: "#00F0B5",
  mint: "#C0FFF0",
  bg: "#060D0A",
  surface: "#0B1410",
  card: "#101E18",
  cardBorder: "#1A3028",
  text: "#E8F4F0",
  muted: "#7A9E94",
  danger: "#FF5A5A",
  warning: "#FFB830",
  gold: "#FFD700",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Nunito:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Nunito',sans-serif;background:${T.bg};color:${T.text};min-height:100vh;}
  ::-webkit-scrollbar{width:6px;}
  ::-webkit-scrollbar-track{background:${T.surface};}
  ::-webkit-scrollbar-thumb{background:${T.primary};border-radius:3px;}
  h1,h2,h3,h4,h5{font-family:'Syne',sans-serif;}
  input,textarea,select{font-family:'Nunito',sans-serif;}
  button{cursor:pointer;font-family:'Nunito',sans-serif;}
  a{text-decoration:none;color:inherit;}
  .shimmer{background:linear-gradient(90deg,${T.card} 25%,${T.cardBorder} 50%,${T.card} 75%);background-size:200% 100%;animation:shimmer 1.5s infinite;}
  @keyframes shimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
  @keyframes pulse{0%,100%{box-shadow:0 0 0 0 ${T.primary}44;}50%{box-shadow:0 0 0 12px ${T.primary}00;}}
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
  @keyframes spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
  .fadeUp{animation:fadeUp 0.6s ease forwards;}
  .float{animation:float 3s ease-in-out infinite;}
  .pulse{animation:pulse 2s infinite;}
`;

// ─── DEFAULT COURSES ───────────────────────────────────────────────────────────
const DEFAULT_COURSES = [
  { id: 1, name: "Machine Learning", price: 4999, duration: "3 Months", level: "Intermediate", category: "AI & ML", enrolled: 124, icon: "🤖" },
  { id: 2, name: "Artificial Intelligence", price: 5999, duration: "4 Months", level: "Advanced", category: "AI & ML", enrolled: 98, icon: "🧠" },
  { id: 3, name: "Data Science", price: 4999, duration: "3 Months", level: "Intermediate", category: "Data", enrolled: 211, icon: "📊" },
  { id: 4, name: "Cyber Security", price: 3999, duration: "2 Months", level: "Intermediate", category: "Security", enrolled: 87, icon: "🔐" },
  { id: 5, name: "Cloud Computing", price: 3999, duration: "2 Months", level: "Beginner", category: "Cloud", enrolled: 156, icon: "☁️" },
  { id: 6, name: "Python Programming", price: 1999, duration: "6 Weeks", level: "Beginner", category: "Programming", enrolled: 342, icon: "🐍" },
  { id: 7, name: "Web Development", price: 2999, duration: "2 Months", level: "Beginner", category: "Web", enrolled: 298, icon: "🌐" },
  { id: 8, name: "Full Stack Web Dev", price: 5999, duration: "5 Months", level: "Advanced", category: "Web", enrolled: 176, icon: "⚡" },
  { id: 9, name: "Programming in Java", price: 2499, duration: "2 Months", level: "Beginner", category: "Programming", enrolled: 143, icon: "☕" },
  { id: 10, name: "Digital Marketing", price: 2999, duration: "6 Weeks", level: "Beginner", category: "Marketing", enrolled: 267, icon: "📣" },
  { id: 11, name: "UI/UX & Graphic Design", price: 3499, duration: "2 Months", level: "Beginner", category: "Design", enrolled: 189, icon: "🎨" },
  { id: 12, name: "HR & Management", price: 2499, duration: "6 Weeks", level: "Beginner", category: "Business", enrolled: 134, icon: "👥" },
  { id: 13, name: "Embedded System", price: 3999, duration: "3 Months", level: "Intermediate", category: "Hardware", enrolled: 72, icon: "🔌" },
  { id: 14, name: "IoT", price: 3999, duration: "3 Months", level: "Intermediate", category: "Hardware", enrolled: 91, icon: "📡" },
  { id: 15, name: "AUTOCAD", price: 2999, duration: "6 Weeks", level: "Beginner", category: "Design", enrolled: 108, icon: "📐" },
  { id: 16, name: "Hybrid & EV", price: 3499, duration: "2 Months", level: "Intermediate", category: "Engineering", enrolled: 63, icon: "⚡🚗" },
  { id: 17, name: "Nano Technology", price: 4499, duration: "3 Months", level: "Advanced", category: "Science", enrolled: 45, icon: "🔬" },
  { id: 18, name: "VLSI", price: 4499, duration: "3 Months", level: "Advanced", category: "Hardware", enrolled: 58, icon: "💡" },
  { id: 19, name: "Finance", price: 2999, duration: "6 Weeks", level: "Beginner", category: "Business", enrolled: 192, icon: "💰" },
  { id: 20, name: "Stock Marketing", price: 2999, duration: "6 Weeks", level: "Beginner", category: "Business", enrolled: 217, icon: "📈" },
  { id: 21, name: "Psychology", price: 1999, duration: "6 Weeks", level: "Beginner", category: "Social", enrolled: 156, icon: "🧩" },
  { id: 22, name: "English Communication", price: 1499, duration: "4 Weeks", level: "Beginner", category: "Language", enrolled: 284, icon: "🗣️" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const Btn = ({ children, onClick, variant = "primary", size = "md", style: s, disabled }) => {
  const pad = size === "sm" ? "8px 18px" : size === "lg" ? "14px 36px" : "10px 24px";
  const fs = size === "sm" ? 13 : size === "lg" ? 16 : 14;
  const styles = {
    primary: { background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`, color: "#fff", border: "none" },
    outline: { background: "transparent", color: T.primary, border: `1.5px solid ${T.primary}` },
    ghost: { background: "transparent", color: T.muted, border: "none" },
    danger: { background: T.danger, color: "#fff", border: "none" },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: pad, fontSize: fs, fontWeight: 600, borderRadius: 10,
        transition: "all 0.2s", ...styles[variant], ...s,
        opacity: disabled ? 0.5 : 1,
        fontFamily: "'Nunito', sans-serif",
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${T.primary}33`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
    >{children}</button>
  );
};

const Input = ({ label, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, color: T.muted, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{label}</label>}
    <input
      {...props}
      style={{
        width: "100%", padding: "12px 16px", background: T.surface,
        border: `1.5px solid ${T.cardBorder}`, borderRadius: 10, color: T.text, fontSize: 14,
        outline: "none", transition: "border 0.2s",
        ...props.style,
      }}
      onFocus={e => e.target.style.borderColor = T.primary}
      onBlur={e => e.target.style.borderColor = T.cardBorder}
    />
  </div>
);

const Tag = ({ children, color }) => (
  <span style={{
    padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700,
    background: `${color || T.primary}22`, color: color || T.primary, letterSpacing: 0.5,
  }}>{children}</span>
);

// ─── NAVBAR ────────────────────────────────────────────────────────────────────
function NavBar({ page, setPage, user, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navLinks = [
    { id: "home", label: "Home" },
    { id: "courses", label: "Courses" },
    { id: "services", label: "Services" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: `${T.bg}ee`, backdropFilter: "blur(20px)",
      borderBottom: `1px solid ${T.cardBorder}`,
      padding: "0 24px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      {/* Logo */}
      <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, fontWeight: 900, color: "#fff", fontFamily: "Syne",
        }}>C</div>
        <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20, color: T.text }}>
          Cramy
        </span>
      </div>

      {/* Desktop Links */}
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        {navLinks.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)} style={{
            background: "none", border: "none", color: page === l.id ? T.primary : T.muted,
            fontSize: 14, fontWeight: 600, padding: "8px 14px", borderRadius: 8,
            transition: "all 0.2s", cursor: "pointer",
            borderBottom: page === l.id ? `2px solid ${T.primary}` : "2px solid transparent",
          }}>{l.label}</button>
        ))}
      </div>

      {/* Auth */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {user ? (
          <>
            <Btn size="sm" variant="outline" onClick={() => setPage(user.role === "admin" ? "admin" : "userDash")}>
              {user.role === "admin" ? "⚙️ Admin" : "📚 Dashboard"}
            </Btn>
            <Btn size="sm" variant="ghost" onClick={onLogout}>Logout</Btn>
          </>
        ) : (
          <Btn size="sm" onClick={() => setPage("login")}>Sign In</Btn>
        )}
      </div>
    </nav>
  );
}

// ─── LOGIN PAGE ────────────────────────────────────────────────────────────────
function LoginPage({ setPage, setUser }) {
  const [step, setStep] = useState("email"); // email | otp
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpDisplay, setOtpDisplay] = useState("");

  const handleSendOtp = () => {
    if (!email || !email.includes("@")) { setError("Enter a valid email"); return; }
    setLoading(true);
    setError("");
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      setOtpDisplay(code);
      setLoading(false);
      setStep("otp");
    }, 1500);
  };

  const handleVerifyOtp = () => {
    if (otp !== generatedOtp) { setError("Invalid OTP. Please try again."); return; }
    setError("");
    const role = email.toLowerCase() === "amritmarichamy@gmail.com" ? "admin" : "user";
    setUser({ email, role, name: role === "admin" ? "Admin" : email.split("@")[0] });
    setPage(role === "admin" ? "admin" : "userDash");
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: `radial-gradient(ellipse at 30% 50%, ${T.primary}12, transparent 60%), ${T.bg}`,
      padding: 24,
    }}>
      <style>{css}</style>
      <div className="fadeUp" style={{
        width: "100%", maxWidth: 440,
        background: T.card, border: `1px solid ${T.cardBorder}`,
        borderRadius: 24, padding: 40,
        boxShadow: `0 40px 80px ${T.primary}15`,
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", margin: "0 auto 16px",
            background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, fontWeight: 900, color: "#fff", fontFamily: "Syne",
            boxShadow: `0 8px 24px ${T.primary}44`,
          }}>C</div>
          <h2 style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, color: T.text }}>
            Welcome to Cramy
          </h2>
          <p style={{ color: T.muted, fontSize: 14, marginTop: 6 }}>
            {step === "email" ? "Sign in to your learning journey" : `OTP sent to ${email}`}
          </p>
        </div>

        {step === "email" ? (
          <>
            <Input label="Email Address" type="email" placeholder="your@email.com"
              value={email} onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSendOtp()} />
            {error && <p style={{ color: T.danger, fontSize: 13, marginBottom: 12 }}>⚠️ {error}</p>}
            <Btn onClick={handleSendOtp} disabled={loading} style={{ width: "100%" }} size="lg">
              {loading ? "Sending OTP..." : "Send OTP →"}
            </Btn>
          </>
        ) : (
          <>
            {/* Demo OTP box */}
            <div style={{
              background: `${T.primary}15`, border: `1px solid ${T.primary}44`,
              borderRadius: 10, padding: "10px 14px", marginBottom: 16,
              fontSize: 13, color: T.primary,
            }}>
              📧 Demo Mode — Your OTP: <strong style={{ fontSize: 18, letterSpacing: 3 }}>{otpDisplay}</strong>
              <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>
                (In production, this would be emailed via Gmail SMTP)
              </div>
            </div>
            <Input label="Enter 6-Digit OTP" type="text" placeholder="------"
              value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              style={{ textAlign: "center", fontSize: 24, letterSpacing: 6, fontWeight: 700 }}
              onKeyDown={e => e.key === "Enter" && handleVerifyOtp()} />
            {error && <p style={{ color: T.danger, fontSize: 13, marginBottom: 12 }}>⚠️ {error}</p>}
            <Btn onClick={handleVerifyOtp} style={{ width: "100%" }} size="lg">
              Verify & Login →
            </Btn>
            <div style={{ textAlign: "center", marginTop: 12 }}>
              <button onClick={() => { setStep("email"); setError(""); }} style={{
                background: "none", border: "none", color: T.muted, fontSize: 13, cursor: "pointer",
              }}>← Change email</button>
            </div>
          </>
        )}

        <div style={{ textAlign: "center", marginTop: 24, fontSize: 12, color: T.muted }}>
          Admin login: amritmarichamy@gmail.com
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ─────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const stats = [
    { value: "2500+", label: "Students Enrolled" },
    { value: "22+", label: "Courses Offered" },
    { value: "98%", label: "Placement Rate" },
    { value: "50+", label: "Expert Mentors" },
  ];

  const featuredCourses = DEFAULT_COURSES.slice(0, 6);

  return (
    <div style={{ paddingTop: 64 }}>
      {/* HERO */}
      <section style={{
        minHeight: "92vh", display: "flex", alignItems: "center",
        background: `radial-gradient(ellipse at 20% 50%, ${T.primary}18, transparent 60%),
                     radial-gradient(ellipse at 80% 20%, ${T.primaryDark}12, transparent 50%), ${T.bg}`,
        padding: "80px 40px", position: "relative", overflow: "hidden",
      }}>
        {/* BG decoration */}
        <div style={{
          position: "absolute", right: -100, top: "50%", transform: "translateY(-50%)",
          width: 600, height: 600, borderRadius: "50%",
          background: `radial-gradient(circle, ${T.primary}08, transparent 70%)`,
          pointerEvents: "none",
        }} />
        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: `linear-gradient(${T.cardBorder}44 1px, transparent 1px),
                           linear-gradient(90deg, ${T.cardBorder}44 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div className="fadeUp">
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: `${T.primary}18`, border: `1px solid ${T.primary}44`,
                borderRadius: 100, padding: "6px 16px", marginBottom: 24,
              }}>
                <span style={{ width: 8, height: 8, background: T.primary, borderRadius: "50%", display: "inline-block" }} className="pulse" />
                <span style={{ fontSize: 13, color: T.primary, fontWeight: 600 }}>India's Premium EdTech Platform</span>
              </div>

              <h1 style={{
                fontFamily: "Syne", fontSize: "clamp(36px, 5vw, 58px)",
                fontWeight: 800, lineHeight: 1.1, marginBottom: 20, color: T.text,
              }}>
                Learn. Grow.<br />
                <span style={{ color: T.primary }}>Succeed.</span>
              </h1>

              <p style={{ fontSize: 17, color: T.muted, lineHeight: 1.7, marginBottom: 32, maxWidth: 460 }}>
                Master in-demand skills with industry experts. From AI & Machine Learning to Digital Marketing — your career transformation starts here.
              </p>

              <div style={{ display: "flex", gap: 14 }}>
                <Btn size="lg" onClick={() => setPage("courses")}>Explore Courses →</Btn>
                <Btn size="lg" variant="outline" onClick={() => setPage("about")}>Meet Our CEO</Btn>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="float" style={{ display: "flex", justifyContent: "center" }}>
              <div style={{
                width: 320, height: 320, borderRadius: "50%",
                background: `linear-gradient(135deg, ${T.primary}22, ${T.primaryDark}11)`,
                border: `2px solid ${T.primary}33`,
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", boxShadow: `0 0 80px ${T.primary}22`,
              }}>
                <div style={{
                  width: 200, height: 200,
                  background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`,
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 80, fontFamily: "Syne", fontWeight: 900, color: "#fff",
                }}>C</div>
                {/* Orbiting icons */}
                {["🤖", "📊", "🔐", "🎨"].map((icon, i) => (
                  <div key={i} style={{
                    position: "absolute",
                    top: `${[10, 70, 60, 5][i]}%`,
                    left: `${[60, 75, 15, 20][i]}%`,
                    width: 48, height: 48, borderRadius: 12,
                    background: T.card, border: `1px solid ${T.cardBorder}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, boxShadow: `0 4px 16px ${T.bg}`,
                    animation: `float ${2.5 + i * 0.4}s ease-in-out infinite`,
                    animationDelay: `${i * 0.3}s`,
                  }}>{icon}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20,
            marginTop: 60, padding: "30px 0",
            borderTop: `1px solid ${T.cardBorder}`,
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Syne", fontSize: 36, fontWeight: 800, color: T.primary }}>{s.value}</div>
                <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section style={{ padding: "80px 40px", background: T.surface }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Tag>Popular Courses</Tag>
            <h2 style={{ fontFamily: "Syne", fontSize: 38, fontWeight: 800, margin: "12px 0 8px" }}>
              Start Your Journey
            </h2>
            <p style={{ color: T.muted, fontSize: 15 }}>Handpicked courses to launch your career</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 32 }}>
            {featuredCourses.map(c => <CourseCard key={c.id} course={c} />)}
          </div>
          <div style={{ textAlign: "center" }}>
            <Btn size="lg" onClick={() => setPage("courses")}>View All 22 Courses →</Btn>
          </div>
        </div>
      </section>

      {/* CEO SECTION */}
      <section style={{
        padding: "80px 40px",
        background: `radial-gradient(ellipse at 80% 50%, ${T.primary}12, transparent 60%), ${T.bg}`,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center",
            background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 24, padding: 48,
          }}>
            <div>
              <Tag>Leadership</Tag>
              <h2 style={{ fontFamily: "Syne", fontSize: 36, fontWeight: 800, margin: "16px 0 12px" }}>
                Vision Behind Cramy
              </h2>
              <p style={{ color: T.muted, fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
                "At Cramy, we believe every student deserves access to world-class education. Our mission is to bridge the gap between academic learning and industry requirements through practical, hands-on courses."
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "Syne", fontWeight: 800, fontSize: 18, color: "#fff",
                }}>G</div>
                <div>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18 }}>Gokul</div>
                  <div style={{ color: T.muted, fontSize: 13 }}>Founder & CEO, Cramy</div>
                </div>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{
                width: "100%", aspectRatio: "4/5", borderRadius: 20,
                overflow: "hidden", border: `2px solid ${T.primary}44`,
                boxShadow: `0 20px 60px ${T.primary}22`,
              }}>
                <img src="/mnt/user-data/uploads/ceo.jpg" alt="Gokul - CEO"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={e => {
                    e.target.style.display = "none";
                    e.target.parentElement.style.background = `linear-gradient(135deg, ${T.primary}22, ${T.primaryDark}11)`;
                    e.target.parentElement.innerHTML += `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:80px;font-family:Syne;font-weight:900;color:${T.primary}">G</div>`;
                  }} />
              </div>
              <div style={{
                position: "absolute", bottom: -16, right: -16,
                background: T.primary, borderRadius: 16, padding: "12px 20px",
                fontFamily: "Syne", fontWeight: 800, fontSize: 14, color: T.bg,
              }}>5+ Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── COURSE CARD ───────────────────────────────────────────────────────────────
function CourseCard({ course, onEnroll, enrolled }) {
  const levelColor = { Beginner: "#00C896", Intermediate: T.warning, Advanced: T.danger }[course.level] || T.primary;
  return (
    <div style={{
      background: T.card, border: `1px solid ${T.cardBorder}`,
      borderRadius: 16, padding: 20, transition: "all 0.3s",
      cursor: "default",
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.borderColor = T.primary + "66";
        e.currentTarget.style.boxShadow = `0 16px 40px ${T.primary}15`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "";
        e.currentTarget.style.borderColor = T.cardBorder;
        e.currentTarget.style.boxShadow = "";
      }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12, fontSize: 24,
          background: `${T.primary}18`, display: "flex", alignItems: "center", justifyContent: "center",
        }}>{course.icon}</div>
        <Tag color={levelColor}>{course.level}</Tag>
      </div>
      <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, marginBottom: 6, lineHeight: 1.3 }}>{course.name}</h3>
      <div style={{ color: T.muted, fontSize: 12, marginBottom: 14, display: "flex", gap: 12 }}>
        <span>⏱ {course.duration}</span>
        <span>👥 {course.enrolled} enrolled</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: `1px solid ${T.cardBorder}` }}>
        <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20, color: T.primary }}>
          ₹{course.price.toLocaleString()}
        </span>
        {onEnroll && (
          enrolled
            ? <Tag color={T.primary}>✓ Enrolled</Tag>
            : <Btn size="sm" onClick={() => onEnroll(course.id)}>Enroll</Btn>
        )}
      </div>
    </div>
  );
}

// ─── COURSES PAGE ──────────────────────────────────────────────────────────────
function CoursesPage({ courses, user, setPage }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const categories = ["All", ...new Set(courses.map(c => c.category))];
  const filtered = courses.filter(c =>
    (cat === "All" || c.category === cat) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingTop: 90, padding: "90px 40px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <Tag>All Programs</Tag>
        <h1 style={{ fontFamily: "Syne", fontSize: 42, fontWeight: 800, margin: "12px 0 8px" }}>Our Courses</h1>
        <p style={{ color: T.muted, fontSize: 15 }}>22 industry-aligned programs to accelerate your career</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
        <input
          placeholder="🔍 Search courses..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{
            padding: "10px 16px", background: T.card, border: `1px solid ${T.cardBorder}`,
            borderRadius: 10, color: T.text, fontSize: 14, width: 260, outline: "none",
          }}
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: "8px 16px", borderRadius: 8, fontSize: 12, fontWeight: 600,
              background: cat === c ? T.primary : T.card,
              color: cat === c ? T.bg : T.muted,
              border: `1px solid ${cat === c ? T.primary : T.cardBorder}`,
              cursor: "pointer", transition: "all 0.2s",
            }}>{c}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {filtered.map(c => <CourseCard key={c.id} course={c} />)}
      </div>
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: 60, color: T.muted }}>
          <div style={{ fontSize: 40 }}>🔍</div>
          <p style={{ marginTop: 12 }}>No courses found for "{search}"</p>
        </div>
      )}

      {!user && (
        <div style={{
          marginTop: 48, textAlign: "center", padding: 40,
          background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 20,
        }}>
          <h3 style={{ fontFamily: "Syne", fontSize: 22, marginBottom: 8 }}>Ready to enroll?</h3>
          <p style={{ color: T.muted, marginBottom: 16 }}>Sign in to enroll in courses and track your progress</p>
          <Btn size="lg" onClick={() => setPage("login")}>Sign In to Enroll →</Btn>
        </div>
      )}
    </div>
  );
}

// ─── SERVICES PAGE ─────────────────────────────────────────────────────────────
function ServicesPage() {
  const services = [
    { icon: "🎓", title: "Certification Programs", desc: "Industry-recognized certificates that boost your resume and validate your skills to employers." },
    { icon: "👨‍🏫", title: "1:1 Mentorship", desc: "Personalized guidance from experienced industry professionals to fast-track your learning." },
    { icon: "💼", title: "Placement Assistance", desc: "End-to-end placement support including resume building, mock interviews, and job referrals." },
    { icon: "🎯", title: "Live Projects", desc: "Work on real-world projects that give you practical experience and build your portfolio." },
    { icon: "📱", title: "Mobile Learning", desc: "Learn anytime, anywhere with our mobile-optimized platform and offline content access." },
    { icon: "🌐", title: "Community Access", desc: "Join our vibrant alumni network and peer learning community for continuous growth." },
  ];

  return (
    <div style={{ paddingTop: 90, padding: "90px 40px 60px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Tag>What We Offer</Tag>
          <h1 style={{ fontFamily: "Syne", fontSize: 42, fontWeight: 800, margin: "12px 0 8px" }}>Our Services</h1>
          <p style={{ color: T.muted, fontSize: 15, maxWidth: 500, margin: "0 auto" }}>
            Beyond courses — we provide a complete ecosystem for your professional success
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {services.map((s, i) => (
            <div key={i} style={{
              background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 20, padding: 32,
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.primary + "66"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.cardBorder; e.currentTarget.style.transform = ""; }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ color: T.muted, fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Process */}
        <div style={{ marginTop: 72, textAlign: "center" }}>
          <h2 style={{ fontFamily: "Syne", fontSize: 32, fontWeight: 800, marginBottom: 40 }}>How It Works</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {[
              { step: "01", title: "Choose Course", desc: "Browse our 22+ courses and pick what excites you" },
              { step: "02", title: "Enroll & Pay", desc: "Simple enrollment with flexible payment options" },
              { step: "03", title: "Learn & Build", desc: "Live classes, projects, and expert mentorship" },
              { step: "04", title: "Get Certified", desc: "Earn your certificate and land your dream job" },
            ].map((s, i) => (
              <div key={i} style={{ position: "relative" }}>
                {i < 3 && <div style={{
                  position: "absolute", top: 20, left: "60%", right: "-40%",
                  height: 2, background: `linear-gradient(90deg, ${T.primary}66, transparent)`,
                }} />}
                <div style={{
                  width: 48, height: 48, borderRadius: "50%", margin: "0 auto 16px",
                  background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "Syne", fontWeight: 800, color: T.bg, fontSize: 15,
                  boxShadow: `0 8px 20px ${T.primary}44`,
                }}>{s.step}</div>
                <h4 style={{ fontFamily: "Syne", fontWeight: 700, marginBottom: 8 }}>{s.title}</h4>
                <p style={{ color: T.muted, fontSize: 13 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ────────────────────────────────────────────────────────────────
function AboutPage() {
  const team = [
    { name: "Gokul", role: "Founder & CEO", icon: "G", isReal: true },
    { name: "Tech Lead", role: "Head of Technology", icon: "T" },
    { name: "Career Lead", role: "Placement Director", icon: "C" },
    { name: "Content Lead", role: "Curriculum Designer", icon: "D" },
  ];

  const values = [
    { icon: "🌟", title: "Excellence", desc: "We maintain the highest standards in education quality and student experience." },
    { icon: "🤝", title: "Integrity", desc: "Transparent pricing, honest guidance, and genuine commitment to your success." },
    { icon: "🚀", title: "Innovation", desc: "Continuously updating curriculum to stay ahead of industry trends." },
    { icon: "❤️", title: "Student First", desc: "Every decision we make prioritizes student outcomes and career success." },
  ];

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero */}
      <section style={{
        padding: "80px 40px",
        background: `radial-gradient(ellipse at 50% 50%, ${T.primary}12, transparent 70%), ${T.bg}`,
        textAlign: "center",
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <Tag>Our Story</Tag>
          <h1 style={{ fontFamily: "Syne", fontSize: 48, fontWeight: 800, margin: "16px 0 20px" }}>
            About <span style={{ color: T.primary }}>Cramy</span>
          </h1>
          <p style={{ color: T.muted, fontSize: 16, lineHeight: 1.8 }}>
            Founded with a vision to democratize quality education, Cramy is India's emerging EdTech platform
            dedicated to bridging the gap between learning and industry readiness.
          </p>
        </div>
      </section>

      {/* CEO Feature */}
      <section style={{ padding: "60px 40px", background: T.surface }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "300px 1fr", gap: 48, alignItems: "center",
            background: T.card, border: `1px solid ${T.cardBorder}`,
            borderRadius: 24, padding: 48,
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: 200, height: 240, borderRadius: 20, margin: "0 auto",
                overflow: "hidden", border: `3px solid ${T.primary}`,
                boxShadow: `0 20px 50px ${T.primary}33`,
              }}>
                <img src="/mnt/user-data/uploads/ceo.jpg" alt="Gokul CEO"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={e => {
                    e.target.parentElement.style.background = `linear-gradient(135deg, ${T.primary}33, ${T.primaryDark}11)`;
                    e.target.parentElement.style.display = "flex";
                    e.target.parentElement.style.alignItems = "center";
                    e.target.parentElement.style.justifyContent = "center";
                    e.target.style.display = "none";
                  }} />
              </div>
              <div style={{ marginTop: 16 }}>
                <div style={{ fontFamily: "Syne", fontSize: 24, fontWeight: 800 }}>Gokul</div>
                <div style={{ color: T.primary, fontSize: 14, fontWeight: 600 }}>Founder & CEO</div>
                <div style={{ color: T.muted, fontSize: 12, marginTop: 4 }}>Cramy EdTech</div>
              </div>
            </div>
            <div>
              <h2 style={{ fontFamily: "Syne", fontSize: 32, fontWeight: 800, marginBottom: 20 }}>
                A Message from Our CEO
              </h2>
              <p style={{ color: T.muted, fontSize: 15, lineHeight: 1.8, marginBottom: 16 }}>
                "I started Cramy with a simple belief — that quality education shouldn't be a privilege. Every student, regardless of their background, deserves access to world-class learning resources and mentorship.
              </p>
              <p style={{ color: T.muted, fontSize: 15, lineHeight: 1.8, marginBottom: 16 }}>
                Our team of industry experts and educators work tirelessly to create curricula that are not just academically sound, but practically applicable in real-world scenarios.
              </p>
              <p style={{ color: T.muted, fontSize: 15, lineHeight: 1.8 }}>
                Join us on this journey. Your success is our mission."
              </p>
              <div style={{ marginTop: 24, display: "flex", gap: 16 }}>
                <div style={{ textAlign: "center", padding: "12px 20px", background: `${T.primary}18`, borderRadius: 12, border: `1px solid ${T.primary}44` }}>
                  <div style={{ fontFamily: "Syne", fontSize: 24, fontWeight: 800, color: T.primary }}>2500+</div>
                  <div style={{ fontSize: 12, color: T.muted }}>Students</div>
                </div>
                <div style={{ textAlign: "center", padding: "12px 20px", background: `${T.primary}18`, borderRadius: 12, border: `1px solid ${T.primary}44` }}>
                  <div style={{ fontFamily: "Syne", fontSize: 24, fontWeight: 800, color: T.primary }}>22+</div>
                  <div style={{ fontSize: 12, color: T.muted }}>Courses</div>
                </div>
                <div style={{ textAlign: "center", padding: "12px 20px", background: `${T.primary}18`, borderRadius: 12, border: `1px solid ${T.primary}44` }}>
                  <div style={{ fontFamily: "Syne", fontSize: 24, fontWeight: 800, color: T.primary }}>98%</div>
                  <div style={{ fontSize: 12, color: T.muted }}>Placement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "60px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Syne", fontSize: 32, fontWeight: 800, textAlign: "center", marginBottom: 40 }}>Our Values</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {values.map((v, i) => (
              <div key={i} style={{
                background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 16, padding: 28, textAlign: "center",
              }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{v.icon}</div>
                <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{v.title}</h3>
                <p style={{ color: T.muted, fontSize: 13, lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── CONTACT PAGE ──────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <div style={{ paddingTop: 90, padding: "90px 40px 60px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Tag>Get In Touch</Tag>
          <h1 style={{ fontFamily: "Syne", fontSize: 42, fontWeight: 800, margin: "12px 0 8px" }}>Contact Us</h1>
          <p style={{ color: T.muted }}>We'd love to hear from you. Let's talk!</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {/* Info */}
          <div>
            <h3 style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Reach Out</h3>
            {[
              { icon: "📧", label: "Email", value: "amritmarichamy@gmail.com" },
              { icon: "📍", label: "Location", value: "India" },
              { icon: "🕐", label: "Support Hours", value: "Mon–Sat, 9am–7pm IST" },
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: 16, alignItems: "flex-start",
                marginBottom: 20, padding: 20,
                background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 14,
              }}>
                <div style={{ fontSize: 24 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: 12, color: T.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{item.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div style={{ background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 20, padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 60 }}>✅</div>
                <h3 style={{ fontFamily: "Syne", fontSize: 22, margin: "16px 0 8px" }}>Message Sent!</h3>
                <p style={{ color: T.muted }}>We'll get back to you within 24 hours.</p>
                <Btn style={{ marginTop: 20 }} onClick={() => setSent(false)}>Send Another</Btn>
              </div>
            ) : (
              <>
                <Input label="Full Name" placeholder="Your name" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} />
                <Input label="Email" type="email" placeholder="your@email.com" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })} />
                <Input label="Subject" placeholder="How can we help?" value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })} />
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 13, color: T.muted, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Message</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    rows={4} placeholder="Tell us more..."
                    style={{
                      width: "100%", padding: "12px 16px", background: T.surface,
                      border: `1.5px solid ${T.cardBorder}`, borderRadius: 10, color: T.text,
                      fontSize: 14, outline: "none", resize: "vertical",
                    }} />
                </div>
                <Btn style={{ width: "100%" }} onClick={() => form.name && form.email ? setSent(true) : null}>
                  Send Message →
                </Btn>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ───────────────────────────────────────────────────────────
function AdminDashboard({ courses, setCourses, user, setPage }) {
  const [view, setView] = useState("overview"); // overview | courses | addCourse | editCourse
  const [editCourse, setEditCourse] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", duration: "", level: "Beginner", category: "", icon: "📚" });
  const [msg, setMsg] = useState("");

  const totalStudents = courses.reduce((a, c) => a + c.enrolled, 0);
  const totalRevenue = courses.reduce((a, c) => a + c.price * c.enrolled, 0);

  const saveCourses = async (newCourses) => {
    setCourses(newCourses);
    try { await window.storage.set("cramy_courses", JSON.stringify(newCourses)); } catch (e) {}
  };

  const handleSubmit = () => {
    if (!form.name || !form.price || !form.category) { setMsg("Please fill all required fields"); return; }
    if (editCourse) {
      saveCourses(courses.map(c => c.id === editCourse.id ? { ...editCourse, ...form, price: Number(form.price) } : c));
      setMsg("Course updated successfully! ✓");
    } else {
      const newCourse = { ...form, id: Date.now(), price: Number(form.price), enrolled: 0 };
      saveCourses([...courses, newCourse]);
      setMsg("Course added successfully! ✓");
    }
    setForm({ name: "", price: "", duration: "", level: "Beginner", category: "", icon: "📚" });
    setEditCourse(null);
    setView("courses");
    setTimeout(() => setMsg(""), 3000);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this course?")) {
      saveCourses(courses.filter(c => c.id !== id));
      setMsg("Course deleted. ✓");
      setTimeout(() => setMsg(""), 3000);
    }
  };

  const handleEdit = (course) => {
    setEditCourse(course);
    setForm({ name: course.name, price: course.price, duration: course.duration, level: course.level, category: course.category, icon: course.icon });
    setView("addCourse");
  };

  const sideLinks = [
    { id: "overview", icon: "📊", label: "Overview" },
    { id: "courses", icon: "📚", label: "Manage Courses" },
    { id: "addCourse", icon: "➕", label: "Add Course" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", paddingTop: 64 }}>
      {/* Sidebar */}
      <div style={{
        width: 240, background: T.surface, borderRight: `1px solid ${T.cardBorder}`,
        padding: "24px 16px", position: "sticky", top: 64, height: "calc(100vh - 64px)", overflow: "auto",
      }}>
        <div style={{ padding: "0 8px", marginBottom: 28 }}>
          <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Admin Portal</div>
          <div style={{ fontFamily: "Syne", fontSize: 15, fontWeight: 700 }}>{user.email.split("@")[0]}</div>
          <div style={{ fontSize: 11, color: T.primary }}>⚡ Super Admin</div>
        </div>
        {sideLinks.map(l => (
          <button key={l.id} onClick={() => { setView(l.id); if (l.id === "addCourse") { setEditCourse(null); setForm({ name: "", price: "", duration: "", level: "Beginner", category: "", icon: "📚" }); } }} style={{
            display: "flex", alignItems: "center", gap: 10, width: "100%",
            padding: "10px 12px", borderRadius: 10, marginBottom: 4,
            background: view === l.id || (l.id === "addCourse" && view === "addCourse") ? `${T.primary}22` : "transparent",
            color: view === l.id ? T.primary : T.muted,
            border: view === l.id ? `1px solid ${T.primary}44` : "1px solid transparent",
            fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
            textAlign: "left",
          }}>
            <span>{l.icon}</span> {l.label}
          </button>
        ))}
        <div style={{ borderTop: `1px solid ${T.cardBorder}`, marginTop: 20, paddingTop: 20 }}>
          <button onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: 10, background: "transparent", color: T.muted, fontSize: 14, fontWeight: 600, cursor: "pointer", border: "none" }}>
            🌐 View Website
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 32, overflow: "auto" }}>
        {msg && (
          <div style={{
            background: `${T.primary}22`, border: `1px solid ${T.primary}44`,
            borderRadius: 10, padding: "10px 16px", marginBottom: 20, color: T.primary, fontSize: 14,
          }}>{msg}</div>
        )}

        {view === "overview" && (
          <>
            <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, marginBottom: 24 }}>Dashboard Overview</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 32 }}>
              {[
                { icon: "📚", label: "Total Courses", value: courses.length, color: T.primary },
                { icon: "👥", label: "Total Students", value: totalStudents.toLocaleString(), color: T.warning },
                { icon: "💰", label: "Total Revenue", value: `₹${(totalRevenue / 100000).toFixed(1)}L`, color: "#00D4AA" },
                { icon: "📈", label: "Avg Enrollment", value: Math.round(totalStudents / courses.length), color: "#FF9F5A" },
              ].map((s, i) => (
                <div key={i} style={{
                  background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 16, padding: 24,
                  borderLeft: `3px solid ${s.color}`,
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontFamily: "Syne", fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: T.muted, marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Top courses */}
            <div style={{ background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 20, padding: 24 }}>
              <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Top Performing Courses</h3>
              {[...courses].sort((a, b) => b.enrolled - a.enrolled).slice(0, 5).map((c, i) => (
                <div key={c.id} style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "12px 0",
                  borderBottom: i < 4 ? `1px solid ${T.cardBorder}` : "none",
                }}>
                  <div style={{ width: 28, textAlign: "center", fontFamily: "Syne", fontWeight: 800, color: T.muted, fontSize: 13 }}>#{i + 1}</div>
                  <div style={{ fontSize: 22 }}>{c.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: T.muted }}>{c.category}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "Syne", fontWeight: 700, color: T.primary }}>₹{c.price.toLocaleString()}</div>
                    <div style={{ fontSize: 12, color: T.muted }}>{c.enrolled} students</div>
                  </div>
                  <div style={{ width: 80 }}>
                    <div style={{ height: 6, background: T.cardBorder, borderRadius: 3 }}>
                      <div style={{ height: "100%", background: T.primary, borderRadius: 3, width: `${(c.enrolled / courses[0] ? Math.max(...courses.map(x => x.enrolled)) : 342) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {view === "courses" && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28 }}>Manage Courses ({courses.length})</h2>
              <Btn onClick={() => { setEditCourse(null); setForm({ name: "", price: "", duration: "", level: "Beginner", category: "", icon: "📚" }); setView("addCourse"); }}>
                ➕ Add New Course
              </Btn>
            </div>
            <div style={{ background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 20, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${T.cardBorder}` }}>
                    {["Course", "Category", "Level", "Price", "Enrolled", "Actions"].map(h => (
                      <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontSize: 12, color: T.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c, i) => (
                    <tr key={c.id} style={{ borderBottom: `1px solid ${T.cardBorder}`, transition: "background 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.background = T.surface}
                      onMouseLeave={e => e.currentTarget.style.background = ""}>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 20 }}>{c.icon}</span>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
                            <div style={{ fontSize: 12, color: T.muted }}>{c.duration}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 16px" }}><Tag>{c.category}</Tag></td>
                      <td style={{ padding: "12px 16px", fontSize: 13, color: T.muted }}>{c.level}</td>
                      <td style={{ padding: "12px 16px", fontFamily: "Syne", fontWeight: 700, color: T.primary }}>₹{c.price.toLocaleString()}</td>
                      <td style={{ padding: "12px 16px", fontSize: 13 }}>{c.enrolled}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <Btn size="sm" variant="outline" onClick={() => handleEdit(c)}>Edit</Btn>
                          <Btn size="sm" variant="danger" onClick={() => handleDelete(c.id)}>Del</Btn>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {view === "addCourse" && (
          <div style={{ maxWidth: 600 }}>
            <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, marginBottom: 28 }}>
              {editCourse ? "Edit Course" : "Add New Course"}
            </h2>
            <div style={{ background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 20, padding: 32 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ gridColumn: "span 2" }}>
                  <Input label="Course Name *" placeholder="e.g. Machine Learning" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <Input label="Price (₹) *" type="number" placeholder="4999" value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })} />
                <Input label="Duration" placeholder="3 Months" value={form.duration}
                  onChange={e => setForm({ ...form, duration: e.target.value })} />
                <Input label="Category *" placeholder="AI & ML" value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })} />
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 13, color: T.muted, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Level</label>
                  <select value={form.level} onChange={e => setForm({ ...form, level: e.target.value })} style={{
                    width: "100%", padding: "12px 16px", background: T.surface,
                    border: `1.5px solid ${T.cardBorder}`, borderRadius: 10, color: T.text, fontSize: 14, outline: "none",
                  }}>
                    {["Beginner", "Intermediate", "Advanced"].map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <Input label="Icon (Emoji)" placeholder="🤖" value={form.icon}
                  onChange={e => setForm({ ...form, icon: e.target.value })} />
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <Btn onClick={handleSubmit} style={{ flex: 1 }} size="lg">
                  {editCourse ? "Update Course" : "Add Course"} →
                </Btn>
                <Btn variant="outline" onClick={() => { setView("courses"); setEditCourse(null); }}>Cancel</Btn>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── USER DASHBOARD ────────────────────────────────────────────────────────────
function UserDashboard({ courses, user, setPage }) {
  const [enrolled, setEnrolled] = useState([]);
  const [activeTab, setActiveTab] = useState("explore");

  useEffect(() => {
    const load = async () => {
      try {
        const r = await window.storage.get(`enrolled_${user.email}`);
        if (r) setEnrolled(JSON.parse(r.value));
      } catch (e) {}
    };
    load();
  }, [user.email]);

  const enroll = async (id) => {
    if (enrolled.includes(id)) return;
    const updated = [...enrolled, id];
    setEnrolled(updated);
    try { await window.storage.set(`enrolled_${user.email}`, JSON.stringify(updated)); } catch (e) {}
  };

  const enrolledCourses = courses.filter(c => enrolled.includes(c.id));
  const exploreCourses = courses.filter(c => !enrolled.includes(c.id));

  return (
    <div style={{ display: "flex", minHeight: "100vh", paddingTop: 64 }}>
      {/* Sidebar */}
      <div style={{
        width: 240, background: T.surface, borderRight: `1px solid ${T.cardBorder}`,
        padding: "24px 16px", position: "sticky", top: 64, height: "calc(100vh - 64px)",
      }}>
        <div style={{
          padding: 16, background: T.card, borderRadius: 14, marginBottom: 24,
          border: `1px solid ${T.cardBorder}`,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: "50%", marginBottom: 10,
            background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Syne", fontWeight: 800, fontSize: 20, color: "#fff",
          }}>{user.name[0].toUpperCase()}</div>
          <div style={{ fontFamily: "Syne", fontSize: 15, fontWeight: 700 }}>{user.name}</div>
          <div style={{ fontSize: 12, color: T.muted }}>{user.email}</div>
          <div style={{ marginTop: 8, padding: "4px 10px", background: `${T.primary}18`, borderRadius: 6, display: "inline-block", fontSize: 11, color: T.primary, fontWeight: 600 }}>
            Student
          </div>
        </div>
        {[
          { id: "explore", icon: "🔍", label: "Explore Courses" },
          { id: "my", icon: "📚", label: `My Courses (${enrolled.length})` },
        ].map(l => (
          <button key={l.id} onClick={() => setActiveTab(l.id)} style={{
            display: "flex", alignItems: "center", gap: 10, width: "100%",
            padding: "10px 12px", borderRadius: 10, marginBottom: 4,
            background: activeTab === l.id ? `${T.primary}22` : "transparent",
            color: activeTab === l.id ? T.primary : T.muted,
            border: activeTab === l.id ? `1px solid ${T.primary}44` : "1px solid transparent",
            fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.2s", textAlign: "left",
          }}>
            <span>{l.icon}</span> {l.label}
          </button>
        ))}
        <div style={{ borderTop: `1px solid ${T.cardBorder}`, marginTop: 20, paddingTop: 20 }}>
          <button onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: 10, background: "transparent", color: T.muted, fontSize: 14, fontWeight: 600, cursor: "pointer", border: "none" }}>
            🌐 Browse Website
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: 32 }}>
        {activeTab === "explore" && (
          <>
            <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, marginBottom: 24 }}>
              Explore All Courses
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
              {exploreCourses.map(c => <CourseCard key={c.id} course={c} onEnroll={enroll} enrolled={false} />)}
            </div>
            {exploreCourses.length === 0 && (
              <div style={{ textAlign: "center", padding: 60, color: T.muted }}>
                <div style={{ fontSize: 60 }}>🎉</div>
                <h3 style={{ fontFamily: "Syne", fontWeight: 700, marginTop: 16 }}>You're enrolled in all courses!</h3>
              </div>
            )}
          </>
        )}

        {activeTab === "my" && (
          <>
            <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, marginBottom: 24 }}>
              My Learning ({enrolled.length} courses)
            </h2>
            {enrolledCourses.length === 0 ? (
              <div style={{ textAlign: "center", padding: 60, color: T.muted }}>
                <div style={{ fontSize: 60 }}>📚</div>
                <h3 style={{ fontFamily: "Syne", fontWeight: 700, marginTop: 16 }}>No enrollments yet</h3>
                <p style={{ marginTop: 8 }}>Explore courses and enroll to start learning</p>
                <Btn style={{ marginTop: 20 }} onClick={() => setActiveTab("explore")}>Explore Courses →</Btn>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
                {enrolledCourses.map(c => (
                  <div key={c.id} style={{
                    background: T.card, border: `1px solid ${T.primary}44`,
                    borderRadius: 16, padding: 20,
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                      <div style={{ fontSize: 36 }}>{c.icon}</div>
                      <Tag color={T.primary}>✓ Enrolled</Tag>
                    </div>
                    <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{c.name}</h3>
                    <div style={{ fontSize: 12, color: T.muted, marginBottom: 12 }}>⏱ {c.duration} • {c.level}</div>
                    {/* Progress bar */}
                    <div style={{ marginBottom: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: T.muted, marginBottom: 4 }}>
                        <span>Progress</span><span>0%</span>
                      </div>
                      <div style={{ height: 6, background: T.cardBorder, borderRadius: 3 }}>
                        <div style={{ height: "100%", width: "0%", background: T.primary, borderRadius: 3 }} />
                      </div>
                    </div>
                    <Btn size="sm" style={{ width: "100%", marginTop: 8 }}>Continue Learning →</Btn>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── FOOTER ────────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{
      background: T.surface, borderTop: `1px solid ${T.cardBorder}`,
      padding: "48px 40px 24px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: `linear-gradient(135deg, ${T.primary}, ${T.primaryDark})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Syne", fontWeight: 900, fontSize: 18, color: "#fff",
              }}>C</div>
              <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20 }}>Cramy</span>
            </div>
            <p style={{ color: T.muted, fontSize: 13, lineHeight: 1.7, maxWidth: 260 }}>
              India's premium EdTech platform empowering students with industry-relevant skills and 98% placement support.
            </p>
          </div>
          {[
            { title: "Quick Links", links: [["Home", "home"], ["Courses", "courses"], ["Services", "services"]] },
            { title: "Company", links: [["About Us", "about"], ["Contact", "contact"]] },
          ].map((col, i) => (
            <div key={i}>
              <h4 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>{col.title}</h4>
              {col.links.map(([label, id]) => (
                <button key={id} onClick={() => setPage(id)} style={{
                  display: "block", background: "none", border: "none", color: T.muted,
                  fontSize: 13, padding: "4px 0", cursor: "pointer", transition: "color 0.2s",
                  textAlign: "left",
                }}
                  onMouseEnter={e => e.target.style.color = T.primary}
                  onMouseLeave={e => e.target.style.color = T.muted}
                >{label}</button>
              ))}
            </div>
          ))}
          <div>
            <h4 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Contact</h4>
            <div style={{ color: T.muted, fontSize: 13, lineHeight: 1.8 }}>
              <div>amritmarichamy@gmail.com</div>
              <div style={{ marginTop: 8 }}>Mon–Sat</div>
              <div>9:00 AM – 7:00 PM IST</div>
            </div>
          </div>
        </div>
        <div style={{
          borderTop: `1px solid ${T.cardBorder}`, paddingTop: 20,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          fontSize: 12, color: T.muted,
        }}>
          <span>© 2024 Cramy. All rights reserved.</span>
          <span>Founded by Gokul · Founder & CEO</span>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState(DEFAULT_COURSES);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const r = await window.storage.get("cramy_courses");
        if (r) setCourses(JSON.parse(r.value));
      } catch (e) {}
    };
    loadCourses();
  }, []);

  const logout = () => { setUser(null); setPage("home"); };

  const publicPages = ["home", "courses", "services", "about", "contact"];
  const showNav = page !== "login";
  const showFooter = publicPages.includes(page);

  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.text }}>
      <style>{css}</style>
      {showNav && <NavBar page={page} setPage={setPage} user={user} onLogout={logout} />}

      {page === "login" && <LoginPage setPage={setPage} setUser={setUser} />}
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "courses" && <CoursesPage courses={courses} user={user} setPage={setPage} />}
      {page === "services" && <ServicesPage />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
      {page === "admin" && user?.role === "admin" && (
        <AdminDashboard courses={courses} setCourses={setCourses} user={user} setPage={setPage} />
      )}
      {page === "userDash" && user && (
        <UserDashboard courses={courses} user={user} setPage={setPage} />
      )}
      {page === "admin" && !user && <div style={{ textAlign: "center", padding: 100, color: T.muted }}>Access denied. Please log in.</div>}

      {showFooter && <Footer setPage={setPage} />}
    </div>
  );
}
