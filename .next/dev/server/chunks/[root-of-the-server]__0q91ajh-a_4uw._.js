module.exports=[(()=>{"use strict";return["[project]/src/app/api/admin/projects/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validation.ts [app-route] (ecmascript)");
;
;
;
;
const dynamic = "force-dynamic";
async function GET() {
    const { errorResponse } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireAdminSession"])();
    if (errorResponse) return errorResponse;
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPortfolioData"])({
        includeUnpublished: true
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data);
}
async function POST(request) {
    const { errorResponse } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireAdminSession"])(request);
    if (errorResponse) return errorResponse;
    const body = await request.json().catch(()=>null);
    const validation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateProjectInput"])(body);
    if (!validation.valid || !validation.data) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: validation.error || "Invalid project data."
        }, {
            status: 400
        });
    }
    const project = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createProject"])(validation.data);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        project
    }, {
        status: 201
    });
}
}),"[project]/src/data/defaultPortfolio.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AI_TOOLS",
    ()=>AI_TOOLS,
    "CORE_SKILLS",
    ()=>CORE_SKILLS,
    "DEFAULT_PROJECTS",
    ()=>DEFAULT_PROJECTS,
    "DEFAULT_SETTINGS",
    ()=>DEFAULT_SETTINGS,
    "FAQ_ITEMS",
    ()=>FAQ_ITEMS,
    "SERVICES",
    ()=>SERVICES,
    "SOCIAL_LINKS",
    ()=>SOCIAL_LINKS,
    "WORKFLOW_STEPS",
    ()=>WORKFLOW_STEPS
]);
const DEFAULT_SETTINGS = {
    heroHeadline: "Building Digital Experiences. Powered by Code & AI.",
    heroTagline: "AI-assisted Full-Stack Developer in Kannur, Kerala — focused on development speed, clean implementation, responsive UI, authentication, and secure APIs.",
    aboutHeadline: "AI-Assisted Full-Stack Developer.",
    aboutBio: "I build websites and web applications using AI-assisted development workflows. I focus on development speed, clean implementation, responsive UI, authentication, authorization, API integration, security checks, and user experience.",
    availabilityText: "Open for freelance projects",
    contactEmail: "syamjithLoq@mail.com",
    contactPhone: "+91 9447572837",
    location: "Kannur, Kerala, India"
};
const DEFAULT_PROJECTS = [
    {
        id: "filmfy",
        title: "Filmfy",
        category: "OTT Platform",
        description: "A modern OTT platform with a clean interface to browse and watch available movie trailers.",
        image: "/images/Filmfy.webp",
        technologies: [
            "React",
            "Node.js",
            "Express",
            "MongoDB"
        ],
        liveLink: "https://filmfy.netlify.app",
        githubLink: "https://github.com/syamjith-dev",
        published: true,
        sortOrder: 1,
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-01T00:00:00.000Z"
    },
    {
        id: "she-and-shine",
        title: "She & Shine E-Commerce",
        category: "E-Commerce",
        description: "A modern e-commerce website with a clean, responsive storefront and interactive UI/UX design.",
        image: "/images/SheAndShine.webp",
        technologies: [
            "Node.js",
            "Express",
            "MongoDB",
            "Hbs"
        ],
        liveLink: "https://she-and-shine.onrender.com",
        githubLink: "https://github.com/syamjith-dev",
        published: true,
        sortOrder: 2,
        createdAt: "2026-01-02T00:00:00.000Z",
        updatedAt: "2026-01-02T00:00:00.000Z"
    }
];
const CORE_SKILLS = [
    {
        name: "HTML",
        category: "Frontend"
    },
    {
        name: "CSS",
        category: "Frontend"
    },
    {
        name: "JavaScript",
        category: "Language"
    },
    {
        name: "TypeScript",
        category: "Language"
    },
    {
        name: "React",
        category: "Frontend"
    },
    {
        name: "Next.js",
        category: "Framework"
    },
    {
        name: "Tailwind CSS",
        category: "Styling"
    },
    {
        name: "Node.js",
        category: "Backend"
    },
    {
        name: "Express.js",
        category: "Backend"
    },
    {
        name: "REST APIs",
        category: "Backend"
    },
    {
        name: "MongoDB",
        category: "Database"
    },
    {
        name: "Git & GitHub",
        category: "Version Control"
    }
];
const AI_TOOLS = [
    {
        name: "ChatGPT",
        role: "Architecture & Problem Solving"
    },
    {
        name: "Antigravity",
        role: "Agentic Coding & Verification"
    },
    {
        name: "Codex",
        role: "Code Generation & Refactoring"
    },
    {
        name: "GitHub Copilot",
        role: "Inline Pair Programming"
    },
    {
        name: "Claude",
        role: "System Design & Code Review"
    }
];
const WORKFLOW_STEPS = [
    {
        step: "01",
        title: "Scope & Architecture",
        description: "Define user flows, data models, and component boundaries upfront before writing code.",
        focus: [
            "Requirements",
            "Wireframes",
            "Data Schema"
        ]
    },
    {
        step: "02",
        title: "AI-Assisted Implementation",
        description: "Combine React, Next.js, TypeScript, and Node.js with AI tooling to ship clean, modular code faster.",
        focus: [
            "Clean Components",
            "Responsive UI",
            "Rapid Iteration"
        ]
    },
    {
        step: "03",
        title: "Auth, APIs & Security Checks",
        description: "Implement server-side validation, authentication, authorization, and basic security hygiene.",
        focus: [
            "Input Validation",
            "Protected Routes",
            "API Integration"
        ]
    },
    {
        step: "04",
        title: "Polish & Deployment",
        description: "Refine typography, motion, accessibility, and Core Web Vitals before shipping to production.",
        focus: [
            "Accessibility",
            "SEO Metadata",
            "Production Build"
        ]
    }
];
const SERVICES = [
    {
        number: "01",
        title: "Landing Pages & Business Sites",
        description: "Modern, responsive landing pages designed to communicate your message clearly and convert visitors.",
        deliverables: [
            "Responsive layout",
            "SEO metadata",
            "Contact integration"
        ]
    },
    {
        number: "02",
        title: "Portfolio & Personal Brands",
        description: "Clean, distinctive portfolio websites with thoughtful typography, subtle motion, and fast page loads.",
        deliverables: [
            "Custom UI",
            "GSAP motion",
            "Dark & light mode"
        ]
    },
    {
        number: "03",
        title: "Full-Stack Web Applications",
        description: "End-to-end web apps and e-commerce storefronts with authentication, databases, and API integrations.",
        deliverables: [
            "Next.js / React",
            "Node.js & APIs",
            "Admin dashboards"
        ]
    }
];
const FAQ_ITEMS = [
    {
        id: 1,
        question: "What type of websites do you build?",
        answer: "I build business websites, portfolio websites, landing pages, e-commerce storefronts, and full-stack React and Next.js web applications."
    },
    {
        id: 2,
        question: "How do you use AI in your development workflow?",
        answer: "I use tools like ChatGPT, Antigravity, Codex, GitHub Copilot, and Claude to speed up scaffolding, refactoring, and debugging while personally reviewing architecture, security checks, and UI quality."
    },
    {
        id: 3,
        question: "What technologies do you work with?",
        answer: "My core stack includes HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express.js, REST APIs, and MongoDB."
    },
    {
        id: 4,
        question: "Are the websites responsive and accessible?",
        answer: "Yes. Every site is built mobile-first with semantic HTML, keyboard navigation support, and consistent layouts across mobile, tablet, and desktop."
    },
    {
        id: 5,
        question: "Can you integrate authentication, APIs, and a backend?",
        answer: "Yes. I can implement server-side API routes, authentication and authorization flows, database integration, and admin panels."
    },
    {
        id: 6,
        question: "How can I start a project with you?",
        answer: "Send a message through the contact form below with your project goal, timeline, and any reference links, and I will reply with the next step."
    }
];
const SOCIAL_LINKS = {
    github: "https://github.com/syamjith-dev",
    instagram: "https://instagram.com/im_syam_jith",
    whatsapp: "https://wa.me/919447572837",
    linkedin: "https://www.linkedin.com"
};
}),"[project]/src/lib/auth.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "checkLoginRateLimit",
    ()=>checkLoginRateLimit,
    "clearLoginFailures",
    ()=>clearLoginFailures,
    "createSessionToken",
    ()=>createSessionToken,
    "getAdminSession",
    ()=>getAdminSession,
    "getClearSessionCookieConfig",
    ()=>getClearSessionCookieConfig,
    "getClientIp",
    ()=>getClientIp,
    "getSessionCookieConfig",
    ()=>getSessionCookieConfig,
    "isHttpsRequest",
    ()=>isHttpsRequest,
    "recordLoginFailure",
    ()=>recordLoginFailure,
    "requireAdminSession",
    ()=>requireAdminSession,
    "verifyAdminCredentials",
    ()=>verifyAdminCredentials,
    "verifyOrigin",
    ()=>verifyOrigin,
    "verifySessionToken",
    ()=>verifySessionToken
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
;
;
const SESSION_COOKIE_NAME = "syamjith_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days
// In-memory brute-force protection for admin login
const loginAttempts = new Map();
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
function getClientIp(request) {
    return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
function checkLoginRateLimit(ip) {
    const now = Date.now();
    const entry = loginAttempts.get(ip);
    if (!entry || now > entry.resetAt) {
        return {
            allowed: true
        };
    }
    if (entry.count >= MAX_LOGIN_ATTEMPTS) {
        return {
            allowed: false,
            retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000))
        };
    }
    return {
        allowed: true
    };
}
function recordLoginFailure(ip) {
    const now = Date.now();
    const entry = loginAttempts.get(ip);
    if (!entry || now > entry.resetAt) {
        loginAttempts.set(ip, {
            count: 1,
            resetAt: now + LOGIN_WINDOW_MS
        });
    } else {
        entry.count += 1;
    }
}
function clearLoginFailures(ip) {
    loginAttempts.delete(ip);
}
function getAuthSecret() {
    const secret = process.env.AUTH_SECRET;
    if (secret && secret.length >= 16) {
        return secret;
    }
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return "dev-ephemeral-secret-change-in-production";
}
function signPayload(encodedPayload) {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].createHmac("sha256", getAuthSecret()).update(encodedPayload).digest("base64url");
}
function createSessionToken(email, role = "admin") {
    const now = Date.now();
    const payload = {
        email,
        role,
        iat: now,
        exp: now + SESSION_MAX_AGE_SECONDS * 1000
    };
    const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
    const signature = signPayload(encodedPayload);
    return `${encodedPayload}.${signature}`;
}
function verifySessionToken(token) {
    if (!token || !token.includes(".")) return null;
    const [encodedPayload, signature] = token.split(".");
    if (!encodedPayload || !signature) return null;
    const expectedSignature = signPayload(encodedPayload);
    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expectedSignature);
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].timingSafeEqual(sigBuf, expectedBuf)) return null;
    try {
        const parsed = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
        if (!parsed.email || parsed.role !== "admin" || typeof parsed.exp !== "number") {
            return null;
        }
        if (Date.now() > parsed.exp) return null;
        return parsed;
    } catch  {
        return null;
    }
}
function verifyScryptHash(password, storedHash) {
    const [salt, keyHex] = storedHash.split(":");
    if (!salt || !keyHex) return false;
    try {
        const derived = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].scryptSync(password, salt, 64);
        const keyBuf = Buffer.from(keyHex, "hex");
        if (derived.length !== keyBuf.length) return false;
        return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].timingSafeEqual(derived, keyBuf);
    } catch  {
        return false;
    }
}
function verifyAdminCredentials(email, password) {
    const configuredEmail = process.env.ADMIN_EMAIL || "syamjithLoq@mail.com";
    const configuredHash = process.env.ADMIN_PASSWORD_HASH;
    const configuredPassword = process.env.ADMIN_PASSWORD;
    if (!configuredHash && !configuredPassword) {
        return {
            ok: false,
            error: "Admin authentication is not configured. Set ADMIN_PASSWORD or ADMIN_PASSWORD_HASH in .env.local."
        };
    }
    const emailMatches = email.trim().toLowerCase() === configuredEmail.trim().toLowerCase();
    let passwordMatches = false;
    if (configuredHash) {
        passwordMatches = verifyScryptHash(password, configuredHash);
    } else if (configuredPassword) {
        const inputPassBuf = Buffer.from(password);
        const expectedPassBuf = Buffer.from(configuredPassword);
        passwordMatches = inputPassBuf.length === expectedPassBuf.length && __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].timingSafeEqual(inputPassBuf, expectedPassBuf);
    }
    if (!emailMatches || !passwordMatches) {
        return {
            ok: false,
            error: "Invalid email or password."
        };
    }
    return {
        ok: true
    };
}
async function getAdminSession() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(token);
}
function verifyOrigin(request) {
    const method = request.method.toUpperCase();
    if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
        return true;
    }
    const host = request.headers.get("host");
    if (!host) return false;
    const origin = request.headers.get("origin");
    if (origin) {
        try {
            return new URL(origin).host === host;
        } catch  {
            return false;
        }
    }
    const referer = request.headers.get("referer");
    if (referer) {
        try {
            return new URL(referer).host === host;
        } catch  {
            return false;
        }
    }
    // Allow server-to-server / curl in non-browser dev if no Origin/Referer
    return ("TURBOPACK compile-time value", "development") !== "production";
}
async function requireAdminSession(request) {
    if (request && !verifyOrigin(request)) {
        return {
            session: null,
            errorResponse: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Forbidden: invalid request origin."
            }, {
                status: 403
            })
        };
    }
    const session = await getAdminSession();
    if (!session) {
        return {
            session: null,
            errorResponse: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Unauthorized: authentication required."
            }, {
                status: 401
            })
        };
    }
    if (session.role !== "admin") {
        return {
            session: null,
            errorResponse: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Forbidden: admin role required."
            }, {
                status: 403
            })
        };
    }
    return {
        session,
        errorResponse: null
    };
}
function isHttpsRequest(request) {
    if (!request) return ("TURBOPACK compile-time value", "development") === "production";
    const forwardedProto = request.headers.get("x-forwarded-proto");
    if (forwardedProto) {
        return forwardedProto.split(",")[0].trim() === "https";
    }
    return request.nextUrl.protocol === "https:";
}
function getSessionCookieConfig(token, request) {
    return {
        name: SESSION_COOKIE_NAME,
        value: token,
        httpOnly: true,
        sameSite: "lax",
        secure: isHttpsRequest(request),
        path: "/",
        maxAge: SESSION_MAX_AGE_SECONDS
    };
}
function getClearSessionCookieConfig(request) {
    return {
        name: SESSION_COOKIE_NAME,
        value: "",
        httpOnly: true,
        sameSite: "lax",
        secure: isHttpsRequest(request),
        path: "/",
        maxAge: 0
    };
}
}),"[project]/src/lib/storage.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createProject",
    ()=>createProject,
    "deleteContactMessage",
    ()=>deleteContactMessage,
    "deleteProject",
    ()=>deleteProject,
    "getContactMessages",
    ()=>getContactMessages,
    "getPortfolioData",
    ()=>getPortfolioData,
    "saveContactMessage",
    ()=>saveContactMessage,
    "updateContactMessageRead",
    ()=>updateContactMessageRead,
    "updatePortfolioSettings",
    ()=>updatePortfolioSettings,
    "updateProject",
    ()=>updateProject,
    "uploadThumbnailFile",
    ()=>uploadThumbnailFile
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongodb$29$__ = __turbopack_context__.i("[externals]/mongodb [external] (mongodb, cjs, [project]/node_modules/mongodb)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/defaultPortfolio.ts [app-route] (ecmascript)");
;
;
;
;
;
const DATA_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data");
const PORTFOLIO_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "portfolio.json");
const MESSAGES_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "messages.json");
const globalForMongo = globalThis;
async function getMongoDb() {
    const uri = process.env.MONGODB_URI;
    if (!uri) return null;
    try {
        if (!globalForMongo._mongoClientPromise) {
            const client = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongodb$29$__["MongoClient"](uri, {
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 2000
            });
            globalForMongo._mongoClientPromise = client.connect();
        }
        const client = await globalForMongo._mongoClientPromise;
        const dbName = process.env.MONGODB_DB || "syamjith_portfolio";
        return client.db(dbName);
    } catch  {
        globalForMongo._mongoClientPromise = undefined;
        return null;
    }
}
async function ensureLocalDataFiles() {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(DATA_DIR, {
        recursive: true
    });
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].access(PORTFOLIO_FILE);
    } catch  {
        const initial = {
            settings: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"],
            projects: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_PROJECTS"]
        };
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(PORTFOLIO_FILE, JSON.stringify(initial, null, 2), "utf8");
    }
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].access(MESSAGES_FILE);
    } catch  {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(MESSAGES_FILE, "[]", "utf8");
    }
}
async function readLocalPortfolio() {
    await ensureLocalDataFiles();
    const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].readFile(PORTFOLIO_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return {
        settings: {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"],
            ...parsed.settings ?? {}
        },
        projects: Array.isArray(parsed.projects) ? parsed.projects : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_PROJECTS"]
    };
}
async function writeLocalPortfolio(store) {
    await ensureLocalDataFiles();
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(PORTFOLIO_FILE, JSON.stringify(store, null, 2), "utf8");
}
function stripMongoId(doc) {
    const copy = {
        ...doc
    };
    delete copy._id;
    return copy;
}
async function getPortfolioData(options) {
    const includeUnpublished = options?.includeUnpublished ?? false;
    const db = await getMongoDb();
    if (db) {
        try {
            const projectsCol = db.collection("portfolio_projects");
            const settingsCol = db.collection("portfolio_settings");
            const count = await projectsCol.countDocuments();
            if (count === 0) {
                await projectsCol.insertMany(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_PROJECTS"].map((p)=>({
                        ...p
                    })));
            }
            const filter = includeUnpublished ? {} : {
                published: true
            };
            const [projectDocs, settingsDoc] = await Promise.all([
                projectsCol.find(filter).sort({
                    sortOrder: 1
                }).toArray(),
                settingsCol.findOne({
                    key: "main"
                })
            ]);
            const projects = projectDocs.map((doc)=>stripMongoId(doc));
            let settings = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"];
            if (settingsDoc) {
                const clean = stripMongoId(settingsDoc);
                settings = {
                    heroHeadline: String(clean.heroHeadline ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].heroHeadline),
                    heroTagline: String(clean.heroTagline ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].heroTagline),
                    aboutHeadline: String(clean.aboutHeadline ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].aboutHeadline),
                    aboutBio: String(clean.aboutBio ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].aboutBio),
                    availabilityText: String(clean.availabilityText ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].availabilityText),
                    contactEmail: String(clean.contactEmail ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].contactEmail),
                    contactPhone: String(clean.contactPhone ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].contactPhone),
                    location: String(clean.location ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"].location)
                };
            } else {
                await settingsCol.insertOne({
                    key: "main",
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$defaultPortfolio$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"]
                });
            }
            return {
                settings,
                projects
            };
        } catch  {
        // Fall back to local JSON store if MongoDB query fails
        }
    }
    const local = await readLocalPortfolio();
    return {
        settings: local.settings,
        projects: local.projects.filter((p)=>includeUnpublished || p.published).sort((a, b)=>a.sortOrder - b.sortOrder)
    };
}
async function createProject(input) {
    const now = new Date().toISOString();
    const id = `${input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomBytes(3).toString("hex")}`;
    const db = await getMongoDb();
    if (db) {
        const projectsCol = db.collection("portfolio_projects");
        const count = await projectsCol.countDocuments();
        const newProject = {
            id,
            ...input,
            sortOrder: count + 1,
            createdAt: now,
            updatedAt: now
        };
        await projectsCol.insertOne({
            ...newProject
        });
        return newProject;
    }
    const local = await readLocalPortfolio();
    const newProject = {
        id,
        ...input,
        sortOrder: local.projects.length + 1,
        createdAt: now,
        updatedAt: now
    };
    local.projects.push(newProject);
    await writeLocalPortfolio(local);
    return newProject;
}
async function updateProject(id, input) {
    const now = new Date().toISOString();
    const db = await getMongoDb();
    if (db) {
        const projectsCol = db.collection("portfolio_projects");
        const result = await projectsCol.findOneAndUpdate({
            id
        }, {
            $set: {
                ...input,
                updatedAt: now
            }
        }, {
            returnDocument: "after"
        });
        if (result) {
            return stripMongoId(result);
        }
        return null;
    }
    const local = await readLocalPortfolio();
    const index = local.projects.findIndex((p)=>p.id === id);
    if (index === -1) return null;
    const updated = {
        ...local.projects[index],
        ...input,
        updatedAt: now
    };
    local.projects[index] = updated;
    await writeLocalPortfolio(local);
    return updated;
}
async function deleteProject(id) {
    const db = await getMongoDb();
    if (db) {
        const projectsCol = db.collection("portfolio_projects");
        const res = await projectsCol.deleteOne({
            id
        });
        return res.deletedCount > 0;
    }
    const local = await readLocalPortfolio();
    const next = local.projects.filter((p)=>p.id !== id);
    if (next.length === local.projects.length) return false;
    local.projects = next;
    await writeLocalPortfolio(local);
    return true;
}
async function updatePortfolioSettings(updates) {
    const current = (await getPortfolioData({
        includeUnpublished: true
    })).settings;
    const merged = {
        ...current,
        ...updates
    };
    const db = await getMongoDb();
    if (db) {
        const settingsCol = db.collection("portfolio_settings");
        await settingsCol.updateOne({
            key: "main"
        }, {
            $set: {
                key: "main",
                ...merged
            }
        }, {
            upsert: true
        });
        return merged;
    }
    const local = await readLocalPortfolio();
    local.settings = merged;
    await writeLocalPortfolio(local);
    return merged;
}
async function saveContactMessage(input) {
    const entry = {
        id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
        createdAt: new Date().toISOString(),
        read: false
    };
    const db = await getMongoDb();
    if (db) {
        const messagesCol = db.collection("contact_messages");
        await messagesCol.insertOne({
            ...entry
        });
        return entry;
    }
    await ensureLocalDataFiles();
    const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].readFile(MESSAGES_FILE, "utf8");
    const messages = JSON.parse(raw);
    messages.unshift(entry);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
    return entry;
}
async function getContactMessages() {
    const db = await getMongoDb();
    if (db) {
        const messagesCol = db.collection("contact_messages");
        const docs = await messagesCol.find({}).sort({
            createdAt: -1
        }).toArray();
        return docs.map((doc)=>stripMongoId(doc));
    }
    await ensureLocalDataFiles();
    const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].readFile(MESSAGES_FILE, "utf8");
    return JSON.parse(raw);
}
async function updateContactMessageRead(id, read) {
    const db = await getMongoDb();
    if (db) {
        const messagesCol = db.collection("contact_messages");
        const result = await messagesCol.findOneAndUpdate({
            id
        }, {
            $set: {
                read
            }
        }, {
            returnDocument: "after"
        });
        if (result) {
            return stripMongoId(result);
        }
        return null;
    }
    await ensureLocalDataFiles();
    const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].readFile(MESSAGES_FILE, "utf8");
    const messages = JSON.parse(raw);
    const idx = messages.findIndex((m)=>m.id === id);
    if (idx === -1) return null;
    messages[idx] = {
        ...messages[idx],
        read
    };
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
    return messages[idx];
}
async function deleteContactMessage(id) {
    const db = await getMongoDb();
    if (db) {
        const messagesCol = db.collection("contact_messages");
        const res = await messagesCol.deleteOne({
            id
        });
        return res.deletedCount > 0;
    }
    await ensureLocalDataFiles();
    const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].readFile(MESSAGES_FILE, "utf8");
    const messages = JSON.parse(raw);
    const next = messages.filter((m)=>m.id !== id);
    if (next.length === messages.length) return false;
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(MESSAGES_FILE, JSON.stringify(next, null, 2), "utf8");
    return true;
}
async function uploadThumbnailFile(fileName, buffer) {
    const safeExt = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].extname(fileName).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".webp";
    const uniqueName = `project-${Date.now()}-${__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomBytes(4).toString("hex")}${safeExt}`;
    const uploadsDir = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "public", "uploads");
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(uploadsDir, {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(uploadsDir, uniqueName), buffer);
    return `/uploads/${uniqueName}`;
}
}),"[project]/src/lib/validation.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isValidHttpUrl",
    ()=>isValidHttpUrl,
    "sanitizeText",
    ()=>sanitizeText,
    "validateContactInput",
    ()=>validateContactInput,
    "validateProjectInput",
    ()=>validateProjectInput
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function sanitizeText(value, maxLength) {
    if (typeof value !== "string") return "";
    return value.trim().slice(0, maxLength);
}
function isValidHttpUrl(value) {
    if (!value) return true; // Optional links may be empty
    if (value.startsWith("/")) return true; // Local asset path
    try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch  {
        return false;
    }
}
function validateContactInput(body) {
    if (!body || typeof body !== "object") {
        return {
            valid: false,
            error: "Invalid request payload."
        };
    }
    const record = body;
    const website = sanitizeText(record.website, 200);
    if (website.length > 0) {
        // Honeypot triggered — silently reject as spam
        return {
            valid: false,
            error: "Spam detected."
        };
    }
    const name = sanitizeText(record.name, 100);
    const email = sanitizeText(record.email, 160);
    const subject = sanitizeText(record.subject, 160);
    const message = sanitizeText(record.message, 3000);
    if (name.length < 2) {
        return {
            valid: false,
            error: "Please enter your name (at least 2 characters)."
        };
    }
    if (!EMAIL_REGEX.test(email)) {
        return {
            valid: false,
            error: "Please enter a valid email address."
        };
    }
    if (subject.length < 2) {
        return {
            valid: false,
            error: "Please enter a subject."
        };
    }
    if (message.length < 10) {
        return {
            valid: false,
            error: "Please enter a message (at least 10 characters)."
        };
    }
    return {
        valid: true,
        data: {
            name,
            email,
            subject,
            message
        }
    };
}
function validateProjectInput(body) {
    if (!body || typeof body !== "object") {
        return {
            valid: false,
            error: "Invalid project payload."
        };
    }
    const record = body;
    const title = sanitizeText(record.title, 120);
    const category = sanitizeText(record.category, 60);
    const description = sanitizeText(record.description, 1000);
    const image = sanitizeText(record.image, 500) || "/images/Filmfy.webp";
    const liveLink = sanitizeText(record.liveLink, 500);
    const githubLink = sanitizeText(record.githubLink, 500);
    const published = Boolean(record.published);
    let technologies = [];
    if (Array.isArray(record.technologies)) {
        technologies = record.technologies.map((t)=>sanitizeText(t, 40)).filter(Boolean).slice(0, 15);
    } else if (typeof record.technologies === "string") {
        technologies = record.technologies.split(",").map((t)=>sanitizeText(t, 40)).filter(Boolean).slice(0, 15);
    }
    if (title.length < 2) {
        return {
            valid: false,
            error: "Project title is required."
        };
    }
    if (category.length < 2) {
        return {
            valid: false,
            error: "Project category is required."
        };
    }
    if (description.length < 10) {
        return {
            valid: false,
            error: "Project description must be at least 10 characters."
        };
    }
    if (!isValidHttpUrl(image)) {
        return {
            valid: false,
            error: "Invalid project image URL or path."
        };
    }
    if (!isValidHttpUrl(liveLink)) {
        return {
            valid: false,
            error: "Invalid live demo URL."
        };
    }
    if (!isValidHttpUrl(githubLink)) {
        return {
            valid: false,
            error: "Invalid GitHub URL."
        };
    }
    return {
        valid: true,
        data: {
            title,
            category,
            description,
            image,
            technologies,
            liveLink,
            githubLink,
            published
        }
    };
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:crypto [external] (node:crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),"[externals]/node:fs/promises [external] (node:fs/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs/promises", () => require("node:fs/promises"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0q91ajh-a_4uw._.js.map