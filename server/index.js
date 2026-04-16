
import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envResult = dotenv.config({ path: path.join(__dirname, '.env') });
if (envResult.error && !fs.existsSync(path.join(__dirname, '.env'))) {
    console.warn('[server] No server/.env file — copy server/.env.example and set GMAIL_USER, GMAIL_PASS, ADMIN_EMAIL.');
}

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();

/** Gmail app passwords are often shown with spaces; SMTP expects 16 chars without spaces */
function gmailAuth() {
    const user = (process.env.GMAIL_USER || '').trim();
    const pass = (process.env.GMAIL_PASS || '').replace(/\s+/g, '');
    if (!user || !pass) return null;
    return { user, pass };
}

function escapeHtmlContact(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

const app = express();
app.use(cors());
app.use(express.json());

// Career / contact enquiry — register before static / uploads so path is never shadowed
app.post('/api/contact-enquiry', async (req, res) => {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const workExperience = String(body.workExperience || '').trim();
    const courseInterest = String(body.courseInterest || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !email) {
        return res.status(400).json({ success: false, message: 'Name and email are required.' });
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
        return res.status(400).json({ success: false, message: 'A valid phone number is required (at least 10 digits).' });
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
        return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    try {
        const data = loadData();
        if (!data.contactEnquiries) data.contactEnquiries = [];
        const entry = {
            id: `enq-${Date.now()}`,
            name,
            email,
            phone,
            workExperience,
            courseInterest,
            subject,
            message,
            createdAt: new Date().toISOString()
        };
        data.contactEnquiries.push(entry);
        saveData(data);

        const html = `
      <div style="font-family: system-ui, sans-serif; max-width: 560px; line-height: 1.5;">
        <h2 style="color: #0d9488;">New enquiry — Cramy website</h2>
        <p><strong>Name:</strong> ${escapeHtmlContact(name)}</p>
        <p><strong>Email:</strong> ${escapeHtmlContact(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtmlContact(phone || '—')}</p>
        <p><strong>Work experience:</strong> ${escapeHtmlContact(workExperience || '—')}</p>
        <p><strong>Course interest:</strong> ${escapeHtmlContact(courseInterest || '—')}</p>
        <p><strong>Subject:</strong> ${escapeHtmlContact(subject || '—')}</p>
        <p><strong>Message:</strong></p>
        <pre style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border-radius: 8px;">${escapeHtmlContact(message || '—')}</pre>
      </div>
    `;

        let emailSent = false;
        const auth = gmailAuth();
        if (auth && ADMIN_EMAIL && transporter) {
            try {
                await transporter.sendMail({
                    from: `"Cramy Website" <${auth.user}>`,
                    to: ADMIN_EMAIL,
                    replyTo: email,
                    subject: `[Cramy Enquiry] ${subject || 'Contact form'} — ${name}`,
                    html
                });
                emailSent = true;
            } catch (err) {
                console.error('contact-enquiry email error:', err);
            }
        } else if (!auth || !ADMIN_EMAIL) {
            console.warn('contact-enquiry: skipping email — set GMAIL_USER, GMAIL_PASS, ADMIN_EMAIL in server/.env');
        }

        return res.json({ success: true, id: entry.id, emailSent });
    } catch (err) {
        console.error('contact-enquiry:', err);
        return res.status(500).json({
            success: false,
            message: err.message || 'Could not save your enquiry. Please try again or email us directly.',
        });
    }
});

// Request logger
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Serve static files from uploads directory
const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR);
}
app.use('/uploads', express.static(UPLOADS_DIR));

// Configure Multer for file storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOADS_DIR);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDFs are allowed!'), false);
        }
    }
});

// ─── Simple JSON File Store ──────────────────────────────────
const DATA_FILE = path.join(__dirname, 'data.json');

function loadData() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
            return {
                pendingRequests: data.pendingRequests || [],
                enrollments: data.enrollments || {},
                users: data.users || {},
                courseBrochures: data.courseBrochures || {},
                courses: data.courses || [],
                contactEnquiries: data.contactEnquiries || [],
                userNotifications: data.userNotifications || {},
                tickets: data.tickets || [],
            };
        }
    } catch (e) {
        console.error('Error loading data:', e);
    }
    return {
        pendingRequests: [],
        enrollments: {},
        users: {},
        courseBrochures: {},
        courses: [],
        contactEnquiries: [],
        userNotifications: {},
        tickets: [],
    };
}

function saveData(data) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
        console.error('Error saving data:', e);
    }
}

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
    saveData({
        pendingRequests: [],
        enrollments: {},
        users: {},
        courseBrochures: {},
        courses: [],
        contactEnquiries: [],
        userNotifications: {},
        tickets: [],
    });
}

function pushUserNotification(emailKey, { title, message }) {
    const data = loadData();
    if (!data.userNotifications) data.userNotifications = {};
    const key = String(emailKey || '').trim().toLowerCase();
    if (!key) return;
    if (!data.userNotifications[key]) data.userNotifications[key] = [];
    const entry = {
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        title: String(title || '').slice(0, 200),
        message: String(message || '').slice(0, 2000),
        read: false,
        createdAt: new Date().toISOString(),
    };
    data.userNotifications[key].unshift(entry);
    saveData(data);
    return entry;
}

async function sendLoginNotificationEmail(toEmail, displayName) {
    const auth = gmailAuth();
    if (!auth || !transporter) {
        console.warn('login-notify email: Gmail not configured');
        return false;
    }
    const html = `
      <div style="font-family: system-ui, sans-serif; max-width: 520px; line-height: 1.55;">
        <h2 style="color: #0d9488;">You're signed in to Cramy</h2>
        <p>Hi ${escapeHtmlContact(displayName || 'there')},</p>
        <p>This confirms a successful login to your Cramy learner account. If this wasn't you, please reset access by contacting support.</p>
        <p style="font-size: 13px; color: #64748b;">You’ll also see this update in your dashboard notifications.</p>
      </div>`;
    try {
        await transporter.sendMail({
            from: `"Cramy" <${auth.user}>`,
            to: toEmail,
            subject: 'Cramy — Sign-in notification',
            html,
        });
        return true;
    } catch (err) {
        console.error('login-notify email error:', err);
        return false;
    }
}

// ─── Email Transporter (Gmail + app password) ────────────────
function createTransporter() {
    const auth = gmailAuth();
    if (!auth) return null;
    return nodemailer.createTransport({
        service: 'gmail',
        auth
    });
}
const transporter = createTransporter();

// ─── OTP Endpoint ────────────────────────────────────────────
app.post('/api/send-otp', async (req, res) => {
    const { email, otp } = req.body;

    const fromAddr = process.env.GMAIL_USER
        ? `"Cramy Support" <${process.env.GMAIL_USER}>`
        : '"Cramy Support" <supportcramy@gmail.com>';

    const mailOptions = {
        from: fromAddr,
        to: email,
        subject: 'Your Cramy Verification Code',
        html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #00C39A; text-align: center;">Welcome to Cramy!</h2>
        <p>Dear Learner,</p>
        <p>Please use the following verification code to access your account:</p>
        <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #333; border-radius: 8px; margin: 20px 0;">
          ${otp}
        </div>
        <p>This code will expire in 10 minutes. Do not share this code with anyone.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #999; text-align: center;">&copy; 2026 Cramy EdTech. All rights reserved.</p>
      </div>
    `
    };

    if (!transporter) {
        console.error('send-otp: Gmail not configured (set GMAIL_USER + GMAIL_PASS in server/.env)');
        return res.status(503).json({
            success: false,
            message: 'Email service is not configured on the server.',
        });
    }

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ success: true, message: 'OTP sent successfully' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ success: false, message: 'Failed to send OTP' });
    }
});

// ─── Courses API ─────────────────────────────────────────────

// Get all courses (combines defaults with DB courses)
app.get('/api/courses', (req, res) => {
    const data = loadData();
    res.json({ success: true, courses: data.courses });
});

// Create or Update course
app.post('/api/courses', (req, res) => {
    const data = loadData();
    const course = req.body;

    if (!course.id) {
        course.id = Date.now();
        data.courses.push(course);
    } else {
        const idx = data.courses.findIndex(c => c.id === course.id);
        if (idx !== -1) {
            data.courses[idx] = { ...data.courses[idx], ...course };
        } else {
            data.courses.push(course);
        }
    }

    saveData(data);
    res.json({ success: true, course });
});

// ─── Pending Requests ────────────────────────────────────────

// Get all pending requests
app.get('/api/pending-requests', (req, res) => {
    const data = loadData();
    res.json({ success: true, requests: data.pendingRequests });
});

// Add a new pending request (REQUIRES ADMIN APPROVAL)
app.post('/api/pending-requests', (req, res) => {
    const data = loadData();
    const request = {
        id: Date.now(),
        ...req.body,
        timestamp: new Date().toISOString(),
        status: 'pending' // Initialize as pending
    };
    data.pendingRequests.push(request);

    saveData(data);
    res.json({ success: true, request });
});

// ─── Revenue & Metrics ───────────────────────────────────────
app.get('/api/revenue', (req, res) => {
    const data = loadData();
    const completed = data.pendingRequests.filter(r => r.status === 'completed');
    // Testing: show zeros on admin overview (toggle off when you want live totals from data)
    const metricsTestZero = true;
    const totalRevenue = completed.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const totalClients = Object.keys(data.enrollments).length;
    const totalSells = completed.length;
    const activeUsers = Object.keys(data.users).length;

    res.json({
        success: true,
        metrics: metricsTestZero
            ? { totalRevenue: 0, totalClients: 0, totalSells: 0, activeUsers: 0 }
            : {
                totalRevenue,
                totalClients,
                totalSells,
                activeUsers
            }
    });
});

// Approve a request
app.post('/api/approve-request', (req, res) => {
    const { requestId } = req.body;
    const data = loadData();

    const reqIndex = data.pendingRequests.findIndex(r => Number(r.id) === Number(requestId));
    if (reqIndex === -1) {
        return res.status(404).json({ success: false, message: 'Request not found' });
    }

    const request = data.pendingRequests[reqIndex];
    request.status = 'completed'; // Mark as completed on approval

    // Add to enrollments
    const userEmail = request.userEmail;
    if (!data.enrollments[userEmail]) {
        data.enrollments[userEmail] = [];
    }
    if (!data.enrollments[userEmail].includes(request.courseId)) {
        data.enrollments[userEmail].push(request.courseId);
    }

    saveData(data);
    res.json({ success: true, enrolledCourseIds: data.enrollments[userEmail] });
});

// Reject a request
app.post('/api/reject-request', (req, res) => {
    const { requestId } = req.body;
    const data = loadData();

    data.pendingRequests = data.pendingRequests.filter(r => Number(r.id) !== Number(requestId));
    saveData(data);

    res.json({ success: true });
});

// ─── Enrollments ─────────────────────────────────────────────
app.get('/api/enrollments/:email', (req, res) => {
    const data = loadData();
    const enrolled = data.enrollments[req.params.email] || [];
    res.json({ success: true, enrolledIds: enrolled });
});

// ─── Users ───────────────────────────────────────────────────
app.get('/api/users', (req, res) => {
    const data = loadData();
    res.json({ success: true, users: data.users });
});

app.post('/api/users', (req, res) => {
    const data = loadData();
    const raw = req.body || {};
    const email = String(raw.email || '').trim().toLowerCase();
    if (!email) {
        return res.status(400).json({ success: false, message: 'Email required' });
    }
    const role = ADMIN_EMAIL && email === ADMIN_EMAIL ? 'admin' : 'user';
    const name = role === 'admin' ? 'Admin' : (raw.name || email.split('@')[0]);
    const user = { email, role, name, lastLogin: new Date().toISOString() };
    data.users[email] = user;
    saveData(data);

    setImmediate(() => {
        try {
            pushUserNotification(email, {
                title: 'Signed in successfully',
                message: `Welcome back, ${name}. Track your courses and raise support tickets anytime from your dashboard.`,
            });
            sendLoginNotificationEmail(email, name).catch(() => {});
        } catch (e) {
            console.error('post-login notify:', e);
        }
    });

    res.json({ success: true, user: { email, role, name } });
});

app.get('/api/notifications/:email', (req, res) => {
    const data = loadData();
    const key = String(req.params.email || '').trim().toLowerCase();
    const list = (data.userNotifications && data.userNotifications[key]) || [];
    res.json({ success: true, notifications: list });
});

app.patch('/api/notifications/read', (req, res) => {
    const { email, id } = req.body || {};
    const key = String(email || '').trim().toLowerCase();
    if (!key || !id) {
        return res.status(400).json({ success: false, message: 'email and id required' });
    }
    const data = loadData();
    const list = (data.userNotifications && data.userNotifications[key]) || [];
    const n = list.find((x) => x.id === id);
    if (n) n.read = true;
    saveData(data);
    res.json({ success: true });
});

app.post('/api/tickets', (req, res) => {
    const raw = req.body || {};
    const userEmail = String(raw.userEmail || '').trim().toLowerCase();
    const userName = String(raw.userName || '').trim();
    const subject = String(raw.subject || '').trim();
    const message = String(raw.message || '').trim();
    if (!userEmail || !subject || !message) {
        return res.status(400).json({ success: false, message: 'Email, subject, and message are required.' });
    }
    const data = loadData();
    if (!data.tickets) data.tickets = [];
    const ticket = {
        id: `t-${Date.now()}`,
        userEmail,
        userName: userName || userEmail.split('@')[0],
        subject: subject.slice(0, 200),
        message: message.slice(0, 8000),
        status: 'open',
        createdAt: new Date().toISOString(),
    };
    data.tickets.push(ticket);
    saveData(data);

    try {
        pushUserNotification(userEmail, {
            title: 'Support ticket received',
            message: `We logged your request: “${subject.slice(0, 80)}${subject.length > 80 ? '…' : ''}”. Our team will respond soon.`,
        });
    } catch (e) {
        console.error('ticket notify:', e);
    }

    res.json({ success: true, ticket });
});

app.get('/api/tickets', (req, res) => {
    const data = loadData();
    const email = String(req.query.email || '').trim().toLowerCase();
    let list = data.tickets || [];
    if (email) {
        list = list.filter((t) => t.userEmail === email);
    }
    res.json({ success: true, tickets: list.slice().reverse() });
});

// ─── Course Brochures ────────────────────────────────────────

function normalizeBrochurePath(stored) {
    if (!stored || typeof stored !== 'string') return stored;
    if (stored.startsWith('/')) return stored;
    try {
        const u = new URL(stored);
        return u.pathname + (u.search || '');
    } catch {
        return stored;
    }
}

// Get all brochure URLs (paths relative to API origin, e.g. /uploads/…)
app.get('/api/course-brochures', (req, res) => {
    const data = loadData();
    const raw = data.courseBrochures || {};
    const brochures = {};
    for (const [id, url] of Object.entries(raw)) {
        brochures[id] = normalizeBrochurePath(url);
    }
    res.json({ success: true, brochures });
});

// Upload a brochure for a specific course
app.post('/api/upload-brochure', upload.single('brochure'), (req, res) => {
    const { courseId } = req.body;
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const data = loadData();
    if (!data.courseBrochures) data.courseBrochures = {};

    const brochureUrl = `/uploads/${req.file.filename}`;
    data.courseBrochures[courseId] = brochureUrl;

    saveData(data);

    res.json({
        success: true,
        message: 'Brochure uploaded successfully',
        brochureUrl: brochureUrl
    });
});

// ─── Serve Vite build from dist (optional) + SPA fallback ─────────────────
const distPath = path.join(__dirname, '..', 'dist');
const distIndex = path.join(distPath, 'index.html');

const API_ONLY_HINT_HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Cramy API</title></head>
<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:3rem auto;padding:1.25rem;line-height:1.5">
  <h1 style="margin-top:0">Cramy API is running</h1>
  <p>No <code>dist/</code> build found. This port is the <strong>backend</strong>.</p>
  <p><strong>For the website</strong>, run in another terminal:</p>
  <pre style="background:#f1f5f9;padding:12px;border-radius:8px">npm run dev</pre>
  <p>Then open the URL Vite shows (e.g. <a href="http://localhost:3003">http://localhost:3003</a>).</p>
  <p>Or run <code>npm run build</code> and open <a href="/">/</a> again to load the built app.</p>
</body></html>`;

if (fs.existsSync(distIndex)) {
    app.use(express.static(distPath, { index: 'index.html' }));
}

app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        return next();
    }
    const p = req.path || '';
    if (p.startsWith('/api') || p.startsWith('/uploads')) {
        return next();
    }
    if (!fs.existsSync(distIndex)) {
        if (p === '/' || p === '') {
            return res.type('html').send(API_ONLY_HINT_HTML);
        }
        return next();
    }
    const ext = path.extname(p);
    if (ext && ext !== '.html') {
        return next();
    }
    return res.sendFile(path.resolve(distIndex), (err) => {
        if (err) next(err);
    });
});

// Unhandled /api (e.g. old Node still on :5001 without newer routes) — always JSON, never SPA HTML
app.use((req, res) => {
    const base = (req.originalUrl || "").split("?")[0] || req.path || "";
    if (base.startsWith("/api")) {
        return res.status(404).json({
            success: false,
            message:
                `No API route for ${req.method} ${base}. Close every old "Cramy Backend" terminal, ` +
                `then run npm run server again from this project folder.`,
        });
    }
    res.status(404).type("text").send("Not found");
});

// Export the app for Vercel serverless functions
export default app;

const PORT = Number(process.env.PORT) || 5001;
// Listen whenever this file is run directly — not only when NODE_ENV !== 'production'.
// (Many Windows setups use NODE_ENV=production locally, which previously skipped listen → 404 / wrong process on :5001.)
// Skip listen only on Vercel (serverless exports `app` without listening).
if (process.env.VERCEL !== '1') {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Cramy API listening on port ${PORT} — open http://localhost:${PORT} (not 0.0.0.0)`);
        console.log(`  Ticket API: GET/POST http://127.0.0.1:${PORT}/api/tickets`);
        console.log(`  Frontend dev: run "npm run dev" and use the URL Vite prints (usually http://localhost:3003).`);
    });
}
