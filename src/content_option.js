import headshotImg from "./assets/images/headshot.jpg";
import makaniUserStorySnippetImg from "./assets/images/projects/Makani_User_Story_Snippet.png";
import makaniWireframeNavImg from "./assets/images/projects/Makani_Wireframe_Nav.jpg";
import makaniWireframeCarouselImg from "./assets/images/projects/Makani_Wireframe_Experiences_Carousel.jpg";
import makaniWireframeMembershipImg from "./assets/images/projects/Makani_Wireframe_Membership_Flow.jpg";
import makaniWireframeStep3Img from "./assets/images/projects/Makani_Wireframe_Step3.jpg";
import makaniMarchVideo from "./assets/videos/Makani March.mp4";
import makaniUserStoriesPdf from "./assets/pdfs/Makani User Stories.pdf";
import f4eB2SCampaign1Img from "./assets/images/projects/F4E_B2S_Email_Campaign_1.jpg";
import f4eB2SCampaign2Img from "./assets/images/projects/F4E_B2S_Email_Campaign_2.jpg";
import f4eSalesforceFlowImg from "./assets/images/projects/F4E_Salesforce_Flow.png";
import fitfindrDemoVideo from "./assets/demos/FitFindrDemo.mp4";
// Frame grabbed from fitfindrDemoVideo (the populated "vintage graphic tee" search result,
// with the listing, outfit idea, and fit card all filled in) rather than the GitHub opengraph
// card, since a real product screenshot beats a generic repo-preview placeholder.
import fitfindrScreenshotImg from "./assets/images/projects/FitFindr_App_Screenshot.png";
import networkPathfindingDemoGif from "./assets/demos/NetworkPathfindingDemo.gif";
import simplgateDemoVideo from "./assets/videos/Simplegate Content Gating Made Simple August.mp4";
import bookClubWcagVideo from "./assets/videos/Inbox Messages neessam Demo Forum WCAG June.mp4";
import edTechDashboardRedesignVideo from "./assets/videos/BookBreak Landing Page Re Design.mp4";
import bookClubWcagAriaImg from "./assets/images/projects/BookClub_WCAG_AriaExpanded_DevTools.png";
import bbBeforeImg from "./assets/images/projects/BBBeforeImage.png";
import bbRedesignNoSidebarImg from "./assets/images/projects/BBRedesignNoSidebar.png";
import bbRedesignWSidebarImg from "./assets/images/projects/BBRedesignWSidebar.png";
import breaklogStudentHomeImg from "./assets/images/projects/BreakLog_Student_Home_Dashboard.png";
import breaklogTeacherClassesImg from "./assets/images/projects/BreakLog_Teacher_Classes_Dashboard.png";
import breaklogTeacherRosterImg from "./assets/images/projects/BreakLog_Teacher_Roster.png";
import breaklogAdminOverviewImg from "./assets/images/projects/BreakLog_Admin_School_Overview.png";
import simplgateUploadFormImg from "./assets/images/projects/Simplgate_Upload_Content_Form.png";
import simplgateShareAnalyticsImg from "./assets/images/projects/Simplgate_Share_Content_Analytics.png";
import f4eEventsSiteHomeImg from "./assets/images/projects/F4E_Events_Site_Home.png";
import f4eProgressReportCoverImg from "./assets/images/projects/F4E_Progress_Report_ChrisMartin_Cover.png";
// GitHub social-preview cards, pre-cropped locally (rather than the raw opengraph.githubassets.com
// URL) so the repo name/description stay readable instead of being centered-cropped into a
// mangled fragment by the portfolio grid's fixed-aspect-ratio thumbnail (see po_item img in
// pages/portfolio/style.css). No repo had its own README screenshot or live public demo.
import professorReviewRagCardImg from "./assets/images/projects/ProfessorReviewRAG_GitHub_Card.png";
import provenanceGuardCardImg from "./assets/images/projects/ProvenanceGuard_GitHub_Card.png";
import plantadvisorCardImg from "./assets/images/projects/PlantAdvisor_GitHub_Card.png";
import podclassifierCardImg from "./assets/images/projects/PodClassifier_GitHub_Card.png";
import streamingLeaderboardCardImg from "./assets/images/projects/StreamingLeaderboardEngine_GitHub_Card.png";
import points2dCardImg from "./assets/images/projects/Points2D_GitHub_Card.png";
// Generic/illustrative image (not a real screenshot - this is a confidential, UI-less
// server-to-server backend with no visual to capture) representing backend API integration.
// The three case studies below have no screenshots of their own (confidential company systems,
// a private take-home challenge, and a no-code Zapier flow that was never screenshotted), so
// each uses a real, freely-licensed stock photo picked to match its subject matter instead of
// leaving the card blank.
import marketingAttributionPhotoImg from "./assets/images/projects/MarketingAttribution_Analytics_Photo.jpg";
import rampCtfPhotoImg from "./assets/images/projects/RampCTF_Code_Photo.jpg";
import leadRoutingPhotoImg from "./assets/images/projects/LeadRouting_WorkflowStrategy_Photo.jpg";
// Live screenshots captured Aug 7, 2026 from ordergrowthpartners.com (real production run against
// Katz's Delicatessen, a real NYC business, not a mocked/fake result) and from the n8n suppression
// workflow at n8n.perlearning.com (workflow canvas, logged in as Neessam).
import ogpHeroImg from "./assets/images/projects/OGP_Hero_LiveDemo.jpg";
import ogpScanningImg from "./assets/images/projects/OGP_Scanning_InProgress.jpg";
import ogpResultsImg from "./assets/images/projects/OGP_Audit_Results.jpg";
import n8nWorkflowOverviewImg from "./assets/images/projects/N8N_Suppression_Workflow_Overview.jpg";
import n8nWorkflowDetailImg from "./assets/images/projects/N8N_Suppression_Workflow_Detail.jpg";

const logotext = "NEESSAM";
const meta = {
    title: "Neessam Moustafa",
    description: "Full-stack software engineer and UI/UX designer based in New York, building React/TypeScript and Laravel/PHP systems and AI-powered tools.",
};

const introdata = {
    title: "I'm Neessam",
    animated: {
        first: "I turn ambiguous problems into well-designed, working systems.",
        second: "I ship AI tools that people actually use.",
        third: "I build products end-to-end, design to frontend to infra.",
        fourth: "I automate complex and repetitive workflows, cross-disciplinarily.",
    },
    description: "Full-stack software engineer with a design background. I build production systems and the interfaces people actually use them through.",
    your_img_url: headshotImg,
};

const dataabout = {
    title: "a bit about myself",
    resumeUrl: "/documents/Neessam_Moustafa_Resume.docx",
    // Paragraph 2 is an array of segments (plain text mixed with internal links to
    // matching case studies) instead of a plain string; see pages/about/index.js for the render logic.
    aboutme: [
        "I'm Neessam Moustafa, a full-stack software engineer based in New York with 3+ years of production-level experience shipping React/TypeScript and Laravel/PHP systems for platforms serving hundreds of thousands of users. My path here wasn't a straight line through computer science. I spent years in admissions, marketing, and UI/UX design before moving into engineering full-time, and that background still shapes how I build: I care as much about whether a feature is usable and accessible as I do about whether it's correctly implemented.",
        [
            { text: "Today I'm a Junior Software Engineer at Perpetual Learning, an ed-tech startup, where I work across the whole stack. On the backend, I built " },
            { text: "a marketing attribution and lead-tracking pipeline that captures visitor data and syncs it into our CRM", to: "/portfolio/marketing-attribution-crm-sync" },
            { text: ". On the UI/UX side, I designed " },
            { text: "the BookBreak Reading Tracker experience", to: "/portfolio/bookbreak-reading-tracker-uiux" },
            { text: ". On the frontend, I led a WCAG 2.1 accessibility compliance initiative across the company's product line. And on the DevOps side, I designed and automated software deployments across 150+ servers using Ansible/AWX in a Kubernetes cluster." },
        ],
        "Outside of my day job, I'm a senior at Hunter College (CUNY) studying Computer Science and Math, and I recently completed CodePath's Applied AI Engineering course, where I built retrieval-augmented generation pipelines, multi-tool AI agents, and fine-tuned classifiers from scratch. I've built my career by combining hands-on engineering with product design experience and a genuine curiosity about how new tools, especially AI, change what's possible to build.",
    ],
};
const worktimeline = [{
        jobtitle: "AI Engineering Fellow",
        where: "CodePath",
        date: "Jun 2026 - Aug 2026",
        projectSlugs: ["professor-review-rag-system", "fitfindr", "provenance-guard", "plantadvisor", "podclassifier"],
    },
    {
        jobtitle: "Junior Software Engineer",
        where: "Perpetual Learning",
        date: "May 2024 - Present",
        projectSlugs: ["bookbreak-reading-tracker-uiux", "marketing-attribution-crm-sync", "sales-lead-routing-automation", "n8n-suppression-automation", "book-club-wcag-accessibility", "ed-tech-dashboard-redesign", "breaklog-reading-tracker"],
    },
    {
        jobtitle: "US Development Operations Associate",
        where: "Food4Education",
        date: "Jul 2024 - Present",
        projectSlugs: ["f4e-back-to-school-campaign", "f4e-salesforce-donor-automation", "f4e-events-site", "progress-reports"],
    },
    {
        jobtitle: "Lead UI/UX Designer",
        where: "Makani",
        date: "Nov 2024 - Jan 2025",
        projectSlugs: ["makani-uiux-design"],
    },
    {
        jobtitle: "Admissions Operations Specialist",
        where: "Medical Training Institute of New York",
        whereUrl: "https://mtiofnewyork.com/",
        date: "Jan 2023 - Apr 2024",
    },
    {
        jobtitle: "Software Engineer Intern",
        where: "New Castle County Government",
        date: "Sep 2021 - Sep 2022",
    },
];

const skills = [{
        name: "JavaScript / TypeScript",
        value: 90,
    },
    {
        name: "React",
        value: 88,
    },
    {
        name: "PHP / Laravel",
        value: 85,
    },
    {
        name: "Python",
        value: 82,
    },
    {
        name: "SQL",
        value: 80,
    },
    {
        name: "DevOps (Ansible, Docker, Kubernetes, AWS)",
        value: 75,
    },
    {
        name: "Figma / UI-UX Design",
        value: 78,
    },
];

const services = [{
        title: "Full-Stack Engineering",
        description: "React/TypeScript and Laravel/PHP systems, API design, and data modeling for platforms serving hundreds of thousands of users.",
    },
    {
        title: "UI/UX Design",
        description: "Wireframes, prototypes, and production interfaces, informed by a background in accessibility (WCAG 2.1) and real user research.",
    },
    {
        title: "AI/ML Engineering",
        description: "RAG pipelines, multi-tool AI agents, and fine-tuned classifiers, built and evaluated from scratch with Groq, Hugging Face, and ChromaDB.",
    },
    {
        title: "DevOps & Automation",
        description: "CI/CD pipelines and infrastructure automation across 150+ servers with Ansible/AWX, Docker, and Kubernetes.",
    },
];

// Every dataportfolio entry follows one unified shape: slug (routing), title, description
// (card blurb + detail-page lead paragraph), images[], links[], tags[] (fixed taxonomy),
// meta[] (short Role/Dates/Context/Platform lines), and sections[] (full case-study write-ups,
// empty for projects that don't have one yet). Case studies use real screenshots collected
// into src/assets/images/projects/; several GitHub projects still fall back to GitHub's
// auto-generated repo social-preview image (opengraph.githubassets.com) as a placeholder
// until real product screenshots are collected. A links[] entry can optionally include an
// embedUrl (a platform-specific iframe-embeddable URL, e.g. Loom's /embed/<id> form) to have
// the detail page render it as a playable embed alongside the plain link button.
const dataportfolio = [
    // --- Case studies ---
    {
        slug: "makani-uiux-design",
        title: "Makani, Full UI/UX Design for a Travel Startup",
        description: "Lead UI/UX Designer (Contract), Makani (Travel-Tech Startup). November 2024 to January 2025.",
        // Portfolio-grid card thumbnail only; the rest of the media (wireframes, video, PDF, Loom
        // embed) is placed inline in sections[] below, next to the paragraph each one illustrates.
        images: [makaniUserStorySnippetImg],
        links: [
            { label: "View full user story PDF", url: makaniUserStoriesPdf },
            { label: "Watch video walkthrough", url: "https://www.loom.com/share/06c61382dedf45e1acfb9506ab885dbc?sid=cef7af9b-7eef-4a51-a1d9-1ef8c0093df8", embedUrl: "https://www.loom.com/embed/06c61382dedf45e1acfb9506ab885dbc?sid=cef7af9b-7eef-4a51-a1d9-1ef8c0093df8" },
        ],
        tags: ["Makani", "Design", "Case Study"],
        meta: [
            { label: "Role", value: "Lead UI/UX Designer (Contract), Makani (Travel-Tech Startup)" },
            { label: "Dates", value: "November 2024 to January 2025" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Makani set out to build a travel platform for Muslim travelers, people who want to book stays and experiences that are values-aligned, without having to guess or research every property themselves. The company's roadmap had two intertwined products: Rentals (a \"Swaps\" membership model for home rentals) and Experiences (curated, video-driven trip content). Both needed a full UI/UX design from a near-blank slate, and both needed to work together as one coherent brand.",
                    { media: "video", src: makaniMarchVideo },
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "**User research and stories.** Before any pixels, I wrote structured user stories for each stage of the platform (a Muslim traveler browsing experience videos, a first-time visitor trying to understand the product, an admin monitoring engagement and conversion), each with explicit acceptance criteria (for example, \"experiences shared in videos should be highlighted appropriately, as seen by 10k people\"). This kept the design grounded in specific user goals instead of generic best practices.",
                    { media: "link", url: makaniUserStoriesPdf, label: "View full user story PDF" },
                    "**Wireframes.** Low-fidelity wireframes for the core navigation and page structure: a top nav (Home, Experiences, Swaps, Rentals, Contact Us) paired with a secondary utility nav (How it Works, Browse, Pricing, FAQs, Log in, Apply), and a horizontally-scrolling video carousel pattern used across the Experiences section.",
                    { media: "images", items: [{ src: makaniWireframeNavImg, alt: "Wireframe of Makani's top navigation bar" }] },
                    { media: "images", items: [{ src: makaniWireframeCarouselImg, alt: "Wireframe of the horizontally-scrolling Experiences video carousel" }] },
                    "Wireframes and full-fidelity screens covering the platform's core flows, backed by documented user stories. One example, \"User Story 1: Social Media Integration,\" is grounded in a specific persona (Malak Moustafa) with cited research supporting the design decision, rather than a generic feature request.",
                    {
                        media: "images",
                        items: [
                            { src: makaniUserStorySnippetImg, alt: "User Story 1, Social Media Integration: persona and research snippet for Malak Moustafa" },
                        ],
                    },
                    "**Membership flow design.** A full \"How Membership Works\" flow for the Swaps rental-exchange product: application, home verification and screening, approval notification, and a confirmation card pattern reused across multiple states in the flow, each step visually distinct but consistent with the same card language.",
                    { media: "images", items: [{ src: makaniWireframeMembershipImg, alt: "Wireframe of the full How Membership Works flow" }] },
                    { media: "images", items: [{ src: makaniWireframeStep3Img, alt: "Wireframe of the membership application call-to-action step" }] },
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "This was solo, contract UI/UX work with no existing design system to build from, and a client relationship that required renegotiating scope more than once. Building it as staged, signed-off deliverables (proposal, then wireframes, then flows) rather than one big handoff meant the client and I stayed aligned even as the product direction shifted, and it's why the final product had a clear, buildable roadmap by the end of the contract instead of an open-ended set of ideas.",
                    "Designing from named personas and cited research instead of \"add a share button\" style requests kept the design decisions defensible, each screen traces back to a documented reason a real kind of user would need it.",
                    { media: "embed", url: "https://www.loom.com/embed/06c61382dedf45e1acfb9506ab885dbc?sid=cef7af9b-7eef-4a51-a1d9-1ef8c0093df8", label: "Watch video walkthrough" },
                ],
            },
        ],
    },
    {
        slug: "bookbreak-reading-tracker-uiux",
        title: "BookBreak Reading Tracker, Dashboard Redesign",
        description: "UI/UX design work on the student-facing dashboard for a school reading program (BookBreak).",
        // No public screenshot exists of this specific redesign proposal (searched BookBreak's own
        // site/blog, press coverage, and LinkedIn; the underlying reading-log product wasn't even
        // publicly live yet). Reusing the real screenshot of the shipped BookBreak/BreakLog student
        // dashboard (see the "breaklog-reading-tracker" entry below) since it's the actual, live
        // version of the same student reading-tracker dashboard this entry's redesign work targeted.
        images: [breaklogStudentHomeImg],
        links: [],
        tags: ["Perpetual Learning", "Design", "Case Study"],
        meta: [
            { label: "Context", value: "UI/UX design work on the student-facing dashboard for a school reading program (BookBreak)." },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "The existing student dashboard buried the two things a student actually opens the app to do (see what's coming up, keep track of their own reading progress) under a flat list layout with no visual hierarchy. Schools running reading challenges also needed students to see their standing (leaderboard rank, school-wide progress toward a shared goal) without digging for it.",
                ],
            },
            {
                heading: "What I Redesigned",
                body: [
                    "A full dashboard layout: a persistent left sidebar for navigation and account access, a top utility bar with global search, and a tabbed content area (Upcoming, Shorts, Resources, News, Explore) so students can move between content types without losing their place. Two widgets were pulled up into the sidebar, always visible rather than buried in a menu: a leaderboard card (showing both overall and state rank) and a school-wide reading goal tracker with a live progress count and positive reinforcement copy (\"83 views ahead of schedule\"). The main content area organizes into clear horizontal shelves, \"Upcoming Events\" with live countdowns and one-click registration, and \"Watch Now\" for on-demand content, each using consistent book-cover card treatment so the two sections read as part of the same system rather than bolted together.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "Gamification only works if the payoff is visible without effort. Pulling the leaderboard and school goal out of a settings menu and into the persistent sidebar meant a student's standing was part of the furniture of the app, not something they had to go looking for, which is the difference between a metric that quietly drives behavior and one nobody checks.",
                ],
            },
        ],
    },
    {
        slug: "f4e-back-to-school-campaign",
        title: "Non-Profit MailChimp Campaign",
        description: "US Development Operations Associate, Food4Education. Designed, coded, and A/B tested two donor email campaign variants, delivered via MailChimp.",
        // Portfolio-grid card thumbnail only; both variant screenshots are placed inline in
        // "What I Built" below, directly under the paragraph describing that variant.
        images: [f4eB2SCampaign1Img],
        links: [],
        tags: ["Food4Education", "Marketing", "Design", "Case Study"],
        meta: [
            { label: "Role", value: "US Development Operations Associate, Food4Education" },
            { label: "Deliverable", value: "designed, coded, and A/B tested two donor email campaign variants, delivered via MailChimp" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Back-to-school season is a natural moment to re-engage donors around Food4Education's mission (feeding kids in Africa so they're ready to learn), but that only works if the email itself makes the connection between \"back to school\" and \"your donation funds a school term\" immediately obvious, and makes giving as frictionless as one click.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A responsive HTML email campaign, designed and coded from scratch and packaged for MailChimp, then split into two A/B design variants to test which structure actually moved donors from \"I care about this\" to \"I gave\" faster.",
                    "**Variant 1** leads with a photo-driven hero section and a clear seasonal hook (\"Support African Leadership in Education, Sponsor a Child Today\"), moves straight into three tiered donation CTAs mapped to concrete outcomes ($19 feeds a child for one term, $38 for two terms, $57 for the entire school year), then an embedded video (\"See the Impact in Action\") and a founder quote for social proof.",
                    { media: "images", items: [{ src: f4eB2SCampaign1Img, alt: "Variant 1 email design: photo hero, seasonal hook, and three tiered donation CTAs" }] },
                    "**Variant 2** reframes the same ask as a personal letter (\"Dear Friend of Food4Education,\"), leads with the full-year tier before stepping back down to the smaller ones, and swaps the general impact video for two individual student profile cards (photo, name, school, age/grade, a quote, and a \"Fuel Education\" button each), testing whether naming specific kids outperforms a general appeal.",
                    { media: "images", items: [{ src: f4eB2SCampaign2Img, alt: "Variant 2 email design: personal letter framing with individual student profile cards" }] },
                    "Technical side: built as coded email templates (not drag-and-drop builder exports) for both variants, with inline image assets and plain-text fallback versions, packaged into MailChimp-ready zip files and set up as a true A/B split send rather than a single guessed design.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "Donor emails live or die on how fast someone can go from \"I care about this\" to \"I gave.\" Running two genuinely different structures (a general seasonal appeal versus specific-child personalization) as an actual A/B split, instead of shipping one design on instinct, meant the choice of framing was backed by real donor response data instead of a guess. Coding both variants by hand instead of relying on a template builder meant full control over how each rendered across email clients, which matters more for a nonprofit than almost anywhere else, deliverability and rendering problems directly cost the organization money.",
                ],
            },
        ],
    },
    {
        slug: "f4e-salesforce-donor-automation",
        title: "Salesforce Flow Automation",
        description: "US Development Operations Associate, Food4Education. Built on Salesforce (NPSP data model).",
        // Portfolio-grid card thumbnail only; the Flow screenshot is placed inline in
        // "What I Built" below, right after the paragraph introducing it.
        images: [f4eSalesforceFlowImg],
        links: [],
        tags: ["Food4Education", "Backend", "Marketing", "Case Study"],
        meta: [
            { label: "Role", value: "US Development Operations Associate, Food4Education" },
            { label: "Platform", value: "Salesforce (NPSP data model)" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Food4Education runs recurring donor giving programs where the anniversary of a first gift is a natural, high-leverage moment to reach out (renewal, upgrade ask, or a simple thank-you), but with donor records living in Salesforce and no automated trigger tied to giving-anniversary dates, that moment was being missed at scale. Someone had to remember to check, for every donor, every year.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A Salesforce Flow that scans donor records for giving anniversaries and generates an alert for the development team when one falls due, so outreach happens on a predictable schedule instead of relying on manual tracking.",
                    { media: "images", items: [{ src: f4eSalesforceFlowImg, alt: "Salesforce Flow diagram for the donor anniversary alert automation" }] },
                    "The build went through six iterations before reaching a stable version (V14), each one surfacing a different failure mode rather than a clean first pass:",
                    "One early version miscalculated the anniversary year itself: a donor whose first gift landed near a calendar year boundary came back with the wrong year in the alert because the date-math logic wasn't handling the year rollover correctly. Fixing it meant tracing the actual date formula field step by step rather than assuming Salesforce's default date arithmetic would just work.",
                    "A second, more serious issue surfaced later and failed silently: the Flow's outbound email step was running under a specific user's Salesforce identity, and that address was unverified in Salesforce, meaning it did not have permission to send external emails through Flow. The Flow itself reported success. No error surfaced anywhere in the run log. The alerts simply never arrived, and the gap went unnoticed until someone checked manually. The fix was to repoint the running-user identity to a verified, purpose-built address in V14, and add a manual verification check for any future Flow that sends outbound email under a specific user's identity rather than a shared, pre-verified one.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The silent-failure bug is the real lesson here: a system that reports success and does nothing is worse than one that visibly errors, because nobody goes looking for a problem that isn't announcing itself. Verifying the sending identity's permissions became a standing checklist item afterward, not just a one-off fix, so the same failure mode couldn't recur on a different automation. Getting the anniversary date math right on the first real edge case (a year-boundary donor) also mattered more than it might seem: a wrong year in a personalized outreach note is the kind of small error that makes a donor feel like a number in a database rather than someone the organization actually knows.",
                ],
            },
        ],
    },
    {
        slug: "marketing-attribution-crm-sync",
        title: "Marketing Attribution Pipeline with CRM Sync",
        description: "Backend engineering work for a web platform's marketing and sales operations. Company and vendor names withheld by request; the technical work is described in full.",
        // Stock photo (not a real screenshot - company withheld by request) of a channel-attribution
        // analytics view, standing in for the actual confidential system.
        images: [marketingAttributionPhotoImg],
        links: [],
        tags: ["Perpetual Learning", "Backend", "Case Study"],
        meta: [
            { label: "Context", value: "Backend engineering work for a web platform's marketing and sales operations. Company and vendor names withheld by request; the technical work is described in full." },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "When a visitor fills out a \"request a demo\" form, sales wants to know how that lead actually found the site: which ad, which campaign, which referring page, not just \"they filled out a form.\" Left unsolved, every lead looks the same regardless of whether it came from a paid campaign, an email nurture sequence, organic search, or a direct visit, which makes it impossible to tell which marketing spend is actually working.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "**Capture layer.** Middleware runs on every marketing page request and records the full attribution picture as a visitor browses: UTM parameters, ad-platform click identifiers across multiple networks, referrer domain, first-touch versus last-touch source, approximate geolocation, and a running \"conversion path\" across pages, all persisted in-session so it survives the whole visit rather than just the landing page.",
                    "**Classification engine.** On form submission, a dedicated service resolves that raw tracking data into a clean \"lead source\" label using a prioritized rules engine, several dozen mapping rules covering paid campaigns, nurture emails, and organic/paid traffic per platform, falling back to click-ID matching, then referrer-domain matching, then a user-provided field as a last resort.",
                    "**Sync layer.** The enriched lead is handed to a queued background job that upserts the contact into a third-party CRM via its REST API, with conflict handling so a repeat visitor's record gets merged rather than overwritten, and tiered error handling that distinguishes \"don't retry this\" failures from \"retry this\" failures. If the CRM sync fails for any reason, the job falls back to emailing the sales team the captured lead directly, so a lead is never silently lost to a downstream outage.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "This is the kind of infrastructure nobody notices when it works and everybody feels when it doesn't. It sits underneath a longer-running analytics effort at the company, and building it meant thinking about the whole lifecycle of a piece of data, from a raw click on an ad through to a usable record in someone else's system, including what happens when that last step fails.",
                ],
            },
        ],
    },
    {
        slug: "ramp-metactf-challenge",
        title: "Ramp Technical Challenge: Reverse-Engineering a Hidden Flag",
        description: "A take-home engineering challenge (CTF-style) as part of an application process. Built and solved independently.",
        // Stock photo (not a real screenshot - this was a private take-home assessment) of
        // minified CSS/JS on screen, standing in for the obfuscated markup this challenge involved.
        images: [rampCtfPhotoImg],
        links: [],
        tags: ["Ramp", "Frontend", "Independent", "Case Study"],
        meta: [
            { label: "Context", value: "A take-home engineering challenge (CTF-style) as part of an application process. Built and solved independently." },
        ],
        sections: [
            {
                heading: "The Challenge",
                body: [
                    "The assessment shipped as a bare React app with a single visible clue: a page that fetched something from a URL and displayed it letter by letter, typewriter-style. Getting the first flag was straightforward once the fetch target was identified: a live AWS Lambda Function URL returning a plain-text flag on request. The harder part was a second flag hidden entirely in the page's markup rather than in any visible text or network call.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "**Flag one, the typewriter display.** A small React 18 app using `useEffect` to fetch from the Lambda endpoint, then reveal the returned string one character at a time on a 500ms interval, tracked with local component state rather than a canned animation library.",
                    "**Flag two, DOM archaeology.** The second flag wasn't in any text node. Inspecting the raw page source showed the entire visible layout hidden behind a blanket `display:none` rule, with the real payload split character-by-character across `value` attributes on deeply nested elements, each one only reachable by chaining together partial-match attribute selectors (`data-id^=`, `data-class$=`, `data-tag*=`) through several layers of wrapper `section`/`article`/`div` elements. I wrote a small extraction script that walked that exact structure, pulled each `value` attribute in document order, and concatenated them back into the hidden string.",
                ],
            },
            {
                heading: "Why It's Worth Including",
                body: [
                    "This wasn't graded on visual polish, it was graded on whether I could read someone else's obfuscation strategy and reverse it methodically: inspect the real DOM instead of trusting the rendered page, notice a pattern in how the data was scattered, and write code that reconstructs it deterministically rather than eyeballing it by hand. That's the same instinct that shows up in day-to-day debugging work: distrust the surface, go read the actual structure, and automate the tedious part once you understand the shape of the problem.",
                ],
            },
        ],
    },
    {
        slug: "sales-lead-routing-automation",
        title: "Zapier Lead-Routing Automation for a Free-Trial Sales Pipeline",
        description: "Sales-operations automation work for an education-technology platform. Company name withheld by request.",
        // Stock photo (not a real screenshot - company withheld by request) of a branching
        // trigger/delay/action workflow sketch, standing in for the actual Zapier Paths logic.
        images: [leadRoutingPhotoImg],
        links: [{ label: "Watch Loom code review", url: "https://www.loom.com/share/6730ac41b124400cb5145a089d94ebbd?sid=d52af21e-3113-4865-adfb-bb330a41b71d", embedUrl: "https://www.loom.com/embed/6730ac41b124400cb5145a089d94ebbd?sid=d52af21e-3113-4865-adfb-bb330a41b71d" }],
        tags: ["Perpetual Learning", "Backend", "Automation", "Case Study"],
        meta: [
            { label: "Context", value: "Sales-operations automation work for an education-technology platform. Company name withheld by request." },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Free-trial sign-ups came in through a shared spreadsheet, but nothing routed them to the right person. Coverage was split between project managers by state and region, and nothing automatically told either a PM or the virtual assistants doing outreach that a new lead in their territory needed a follow-up. Left manual, a lead either sits unrouted or someone has to babysit a spreadsheet by hand.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A Zapier automation triggered off new rows in the sign-up spreadsheet, using Zapier's Paths feature to branch the lead down one of several conditional tracks based on which state or region it came from, one path per project manager. Each path first checks whether the lead is already set up in sequence with the CRM, then looks up the matching CRM contact, by email first, with a dedicated fallback error handler that retries the lookup by first and last name if the email search comes up empty. Once the contact is found, the automation creates a next action so the assigned virtual assistant is notified to follow up with that prospect, then writes back to the source spreadsheet row to mark it processed, with its own error handling around that final write so a failed update doesn't silently leave a row in an inconsistent state. The same branching structure repeats per PM, so adding a new project manager's territory means adding a new path rather than rewriting the logic.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "This is lightweight compared to a custom backend build, but it's the same underlying problem as the Marketing Attribution Pipeline case study elsewhere in this packet: get a lead in front of the right person without anything falling through the cracks, and don't let one failure mode (an unmatched email) silently kill the whole lookup. Building it in Zapier instead of custom code was a deliberate choice, this needed to ship fast and be maintainable by non-engineers on the sales team, and defensive fallback logic (try email, then try name) plus writing status back to the source of truth are the same habits that matter regardless of which tool is doing the work.",
                ],
            },
        ],
    },
    {
        slug: "n8n-suppression-automation",
        title: "n8n Automation for Cleaning Marketing Suppression Lists",
        description: "Marketing-operations automation for Perpetual Learning. Built a self-hosted n8n workflow that cross-references validated email lists against five separate bounce/suppression sources and removes matches automatically.",
        images: [n8nWorkflowOverviewImg],
        links: [],
        tags: ["Perpetual Learning", "Backend", "Automation", "Case Study"],
        meta: [
            { label: "Role", value: "Junior Software Engineer, Perpetual Learning" },
            { label: "Tools", value: "n8n (self-hosted), Google Sheets, Google Drive" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Before the marketing team can send to a validated contact list, anyone who already appears on one of several other reference lists, a bounced-email log, the BookBreak sheet, the \"BBNewOnboards_Tally\" sheet, a remove-doubles list, and a previous-email-contacts list, needs to be found and deleted first. Cross-referencing a validated list against five separate sheets by hand doesn't scale, and an earlier version of this process was unreliable enough that marketing had to manually re-run it and double-check the results. I scoped this as roughly a 20-hour build and delivered it as a self-hosted n8n workflow rather than reaching for Zapier, since the branching complexity here (five independent compare-and-delete passes, each needing its own error handling) was past what Zapier's Paths model comfortably handles.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "The workflow triggers off a Google Drive event (a new file landing in a watched `_INPUT` folder), downloads it, and reads the validated \"Customers\" sheet alongside the five reference lists. Each reference list gets its own compare-then-delete pass: a Compare node finds rows in the validated sheet that also appear on that reference list, a Loop node walks the matches one at a time, and a Delete node removes each one from the validated sheet, with explicit Wait steps between deletes to stay under Google Sheets' API rate limits.",
                    { media: "images", items: [{ src: n8nWorkflowDetailImg, alt: "n8n canvas detail showing the repeated Compare Validated vs. X / Delete X from Validated node pattern across five reference lists" }] },
                    "The non-obvious detail that actually made this reliable: deleting rows from a sheet while looping over matches found in that same sheet is order-dependent, deleting row 12 first shifts every row after it up by one, so a match your loop identified as row 15 is no longer at row 15 by the time you get to it. Each pass reverses its input first (a `Reverse Input` node) so deletions happen bottom-up, from the last row to the first, which means every earlier deletion never shifts the position of a row still waiting to be processed. Getting this wrong was the actual bug in the first version, some rows were silently skipped because the loop kept operating on stale row positions, which is exactly the kind of failure that looks like it worked (the automation completed, no error thrown) while quietly leaving bad data behind.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The fix wasn't a rewrite, it was recognizing that a loop mutating the same collection it's iterating over needs to walk in the direction that doesn't invalidate its own indices, the same category of bug as mutating an array while forEach-ing over it. Once fixed, the automation runs unattended: it watches the input folder, processes new files automatically, and emails a completion notice to marketing and me so nobody has to babysit it. Jon Seipp (co-founder/CTO) and Chris Williams (the team's other engineer) both independently flagged this as one of the more complex automations built on the marketing side that quarter, and the choice of n8n over Zapier specifically to get that complexity ceiling was a deliberate tooling call, not a default.",
                ],
            },
        ],
    },
    {
        slug: "book-club-wcag-accessibility",
        title: "WCAG 2.1 Accessibility Remediation for the Book Club Member Forum",
        description: "Frontend accessibility work on Book Club's Discourse-based member forum, part of Perpetual Learning's WCAG 2.1 Level AA compliance initiative.",
        // Portfolio-grid card thumbnail only; the DevTools screenshot and walkthrough video are
        // placed inline in "What I Built" below, next to the paragraph each one backs up.
        images: [bookClubWcagAriaImg],
        links: [],
        tags: ["Perpetual Learning", "Frontend", "Case Study"],
        meta: [
            { label: "Role", value: "Contributor, WCAG 2.1 Level AA Compliance Initiative, Perpetual Learning (Q2 2025)" },
            { label: "Context", value: "Frontend accessibility work on Book Club's Discourse-based member forum, one of the platforms covered by the company's WCAG 2.1 initiative (alongside the ALC, LSC, and BookBreak microsites)." },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Perpetual Learning ran a company-wide initiative to substantially advance WCAG 2.1 Level AA compliance by April 2026, explicitly to prevent university partners from cancelling contracts over accessibility concerns. The Definition of Done required the five highest-risk client accounts to have their concerns addressed and pass accessibility testing tool assessments across four surfaces: the Book Club sign-up page, the ALC and LSC microsites, and the BookBreak microsites.",
                    "On the Book Club member forum specifically, the Messages/Inbox area had concrete WCAG gaps. A collapsible \"profile details\" control on a user's own Messages page didn't reliably communicate its open or closed state to assistive technology, and the page's skip-navigation link needed to be verified as present and correctly wired.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "Working directly in a staging accessibility-testing environment, I audited and verified the fix for the \"Expand/Collapse profile details\" toggle button on the Messages/Inbox page using the browser's DevTools Elements panel: confirmed the button carries an aria-controls attribute pointing to the correct collapsible panel, an aria-label that updates between \"Expand ... profile details\" and \"Collapse ... profile details,\" and that aria-expanded correctly flips between \"false\" and \"true\" in the live DOM as the control is toggled. I also verified the presence of a dedicated skip-navigation link ahead of the repeated navigation chrome.",
                    { media: "video", src: bookClubWcagVideo },
                    { media: "images", items: [{ src: bookClubWcagAriaImg, alt: "DevTools Elements panel showing the aria-expanded attribute toggling on the profile details control" }] },
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "Accessibility defects like this are invisible if you only look at the rendered page. A collapse button can look and behave correctly with a mouse while telling a screen reader nothing useful about its state, or nothing at all. Verifying the fix meant going past the visual result into the actual ARIA attributes and confirming they update correctly on interaction, the same rigor a district or university's own accessibility reviewer would apply before signing off. This work sat inside a broader initiative tied directly to revenue risk (preventing cancellations from the highest-risk client accounts), not a general best-practices cleanup.",
                ],
            },
        ],
    },
    {
        // Intended detail-page layout, not yet renderable (case-study pages aren't built, see CURSOR_BUILD_BRIEF.md):
        // video after "The Problem"; images[2] (before) + images[1] (no-sidebar concept) side by side after
        // "What I Redesigned"; images[0] (with-sidebar concept) after "Why It Matters". Renders as a flat
        // gallery + video today. images[0] leads the array (rather than the before shot) since it also
        // doubles as this card's portfolio-grid thumbnail.
        slug: "ed-tech-dashboard-redesign",
        title: "Ed-Tech Dashboard Redesign",
        description: "UI/UX concept-redesign proposal for the teacher-facing dashboard of BookBreak's School Author Talks platform, comparing a sidebar-driven layout against a full-screen alternative.",
        images: [bbRedesignWSidebarImg, bbRedesignNoSidebarImg, bbBeforeImg],
        video: edTechDashboardRedesignVideo,
        links: [{ label: "Watch redesign walkthrough", url: "https://www.loom.com/share/e96885edc91c41f69898489d446fd9b4?sid=6c58a577-3d15-4e3a-b3ff-4bd7e6419bd7", embedUrl: "https://www.loom.com/embed/e96885edc91c41f69898489d446fd9b4?sid=6c58a577-3d15-4e3a-b3ff-4bd7e6419bd7" }],
        tags: ["Perpetual Learning", "Design", "Case Study"],
        meta: [
            { label: "Context", value: "UI/UX concept-redesign proposal for the dashboard teachers use to browse and register for school author talks (BookBreak). The direct users are teachers, not students." },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "The existing platform was the starting point and kept some of its structure, but it needed a more minimalist visual approach with clearer calls to action. One specific gap called out directly in the walkthrough: the landing area for books/author talks lacked enough description, leaving teachers to already know a title from their own curriculum rather than the platform surfacing what it actually was. Separately, the platform's gamification features (leaderboards, school-wide goals) existed but were buried behind a settings menu, doing nothing to actually encourage engagement. And because the real day-to-day user is a time-strapped teacher deciding what to book, not a student browsing at leisure, every extra decision the interface asked of them was a real cost.",
                ],
            },
            {
                heading: "What I Redesigned",
                body: [
                    "A more minimalist visual pass with more prominent CTAs and richer descriptive content on the book/author-talk landing area, directly addressing the missing-description gap. The biggest structural change was a persistent sidebar surfacing the leaderboard and school-goal widgets that used to be hidden in settings, moved front and center specifically to make the gamification visible and motivating rather than buried. The concept was built out as an interactive Figma prototype (clickable, not just a static comp) so the flow could actually be tested rather than described.",
                    "Global search and a prominent \"Register Now\" CTA sit front and center, with the talk's start time shown inline, so a teacher with limited time can register without digging for the schedule. Each book/author-talk card also got an interactive reveal element: most teachers already know a title from their own curriculum, but for the ones who don't, hovering or clicking surfaces the author-talk title and grade level on demand instead of assuming prior knowledge.",
                    "I also designed a second, full-screen layout option with no sidebar at all, an explicit alternative rather than a single fixed answer. That version trades away the sidebar's prominent leaderboard placement (there was no obvious place to put it in a sidebar-free layout) for a simpler, wider content view. Smaller brand touches, the platform mascot's name, a few emoji accents, and the school's own logo placed next to the product's logo (a \"Welcome Mustangs\"-style personalized banner), were added to bring some warmth to an otherwise minimalist design and signal partnership between the school and the platform, even though students aren't the direct audience here.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "Presenting two real structural options, sidebar-first versus full-screen, made a genuine design trade-off explicit (gamification visibility versus content density) instead of just picking one direction and hoping it was right. Because the actual user is a time-constrained teacher rather than a student browsing casually, every added interaction (the Register Now CTA with inline start time, the hover-reveal for unfamiliar titles) had to earn its place by removing a specific point of hesitation, not just look polished. And small details like matching the school's own logo next to the platform's cost very little to design but do real work signaling to a school administrator that this feels like part of their school, not a bolted-on vendor tool.",
                ],
            },
        ],
    },
    {
        // Screenshots pulled via the Figma MCP connector Aug 6, 2026: Student/Parent Home Dashboard,
        // Teacher Classes Dashboard, Teacher Roster, Admin School Overview. Order matches intended
        // read-through: one screen per audience (student/parent, teacher, admin).
        slug: "breaklog-reading-tracker",
        title: "BreakLog, Designing a Reading Tracker for K-12 Classrooms",
        description: "Lead Product Designer / UX Designer on BreakLog (the BookBreak Reading Tracker), a shipped reading-tracker product for students, teachers, parents, and school admins, live at log.bookbreaks.org.",
        images: [breaklogStudentHomeImg, breaklogTeacherClassesImg, breaklogTeacherRosterImg, breaklogAdminOverviewImg],
        links: [{ label: "View Figma file", url: "https://www.figma.com/design/gGyfAUXklWdlnWMrXPU8iB/BreakLog" }],
        tags: ["Perpetual Learning", "Design", "Case Study"],
        meta: [
            { label: "Role", value: "Lead Product Designer / UX Designer (design lead on this engineering team, owning UX strategy, accessibility, and design system work alongside engineering responsibilities)" },
            { label: "Status", value: "Shipped, live at log.bookbreaks.org" },
            { label: "Tools", value: "Figma, Figma REST API, Stitch, Claude, WCAG 2.1 AA accessibility auditing" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "The BookBreak Reading Tracker, internally nicknamed BreakLog, is a reading tracker built for students alongside their teachers, parents, school librarians, and administrators. The product had to work for three very different audiences at once: kids who needed a screen that felt rewarding and fun, teachers who needed a fast and clear tool for encouraging reading without extra admin overhead, and school IT departments who would not approve an app that failed accessibility review or put student data at risk. That last constraint shaped almost every decision in the project, privacy and accessibility had to be load-bearing parts of the design from day one, or the app would never make it past procurement.",
                ],
            },
            {
                heading: "Key Design Decisions",
                body: [
                    "Cutting the points system. Earlier iterations gamified reading with points; the team standardized on two plain metrics instead, minutes read and days read. Removing points meant auditing dashboards, challenge cards, badge messaging, and teacher-facing reports page by page to replace points-based language everywhere it had spread.",
                    "Rebuilding the challenge model. Reading challenges needed to work at four scopes (class, all of a teacher's classes, grade level, or entire school), with teachers limited to class-level challenges and only admins able to create grade- or school-wide ones. Every challenge card adapts to goal type (minutes vs. days) using one shared component, progress bars live only on the detail page (never the discouraging half-finished bar on a dashboard hero card), and a teacher can only edit or delete challenges they personally created.",
                    "Two front doors. Students and parents sign in via magic link, no password to manage; teachers and admins use standard email and password, matching the more sensitive controls (grading data, roster access) those accounts carry.",
                ],
            },
            {
                heading: "Privacy, Compliance, and Accessibility as Design Constraints",
                body: [
                    "Because the app touches students under 13, COPPA and FERPA shaped the data model directly: a school-consent model where parent emails are submitted by school administrators rather than collected from students or parents inside the app, removing an entire category of direct-from-minor data collection.",
                    "On accessibility, one clear example surfaced late: the original streak badge used yellow text on a yellow background, failing contrast outright. The fix (orange #D97706 on lighter yellow #FCD34D) passes AA while still reading as warm and celebratory. That fix seeded a broader contrast audit across the product, and to keep new visual assets accessible by default, a standalone Badge and Asset Specification Guide was built: exact image dimensions, the full color palette, nine pre-approved WCAG 2.1 AA contrast pairings, free testing tools for non-designers, and a pre-delivery checklist.",
                ],
            },
            {
                heading: "Design System and Cross-Functional Collaboration",
                body: [
                    "The admin and teacher portals had grown inconsistent as features shipped quickly. Cleaning this up followed a three-phase plan: audit existing screens, establish a token-based foundation (color, typography, card/border tokens), then refactor screens onto that foundation instead of one-off styles.",
                    "This was never a solo effort: product direction came from the co-founders, badge and challenge icon assets were produced by the Director of Programs and Operations using the spec guide, and engineering handoff ran through a development lead reviewing Figma directly, often with a dev agent in the loop. Screens were annotated in Figma with the underlying data logic (time windows, CTA state changes, badge lock resolution) to make that handoff smoother, and early-stage screens used Stitch to generate layout candidates grounded in details that already existed in Figma.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The hardest part of this project wasn't any single screen, it was holding three audiences with conflicting needs in mind at once: a student who wants the app to feel rewarding, a teacher who wants it to be fast, and a school IT reviewer who wants it to be defensible. Treating accessibility and privacy as design constraints from the start, rather than a compliance pass at the end, turned out to be what made all three audiences possible to serve with one product.",
                ],
            },
        ],
    },
    // --- GitHub projects ---
    {
        slug: "professor-review-rag-system",
        title: "Professor Review RAG System",
        description: "Professor Review RAG System: a retrieval-augmented generation pipeline using ChromaDB, sentence-transformers, and Groq Llama 3.3 for grounded Q&A with citation enforcement and a refusal path for out-of-scope questions.",
        images: [professorReviewRagCardImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/professor-review-RAG-system" },
            { label: "Watch demo video", url: "https://drive.google.com/file/d/1GkyZjLBVZAPScgDx0SGT0mjGKVebX6Jb/view" },
            { label: "View LinkedIn post", url: "https://www.linkedin.com/posts/neessam_ragprojectmov-activity-7469621795684335616-7wdz" },
        ],
        tags: ["AI Engineering", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "Python, ChromaDB, sentence-transformers (all-MiniLM-L6-v2), Groq (Llama 3.3 70B), Gradio" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Official course catalogs list a course's title and credits but not the things that actually decide your semester: whether exams come from the slides or the textbook, how heavy the weekly workload is, whether a professor curves, or whether attendance is quietly part of the grade. That experiential knowledge lives scattered across reviews, group chats, and word of mouth. I built a retrieval-augmented generation system to make it searchable and answerable with real citations, using a synthetic-but-realistic review corpus (12 professors, real Hunter College departments and course codes, fictional names so no real person's opinions get fabricated).",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A pipeline that ingests 12 plain-text review files, chunks them one review per chunk (the natural retrieval unit, since a fixed-character split would cut a reviewer's point in half), embeds all 64 resulting chunks with a local sentence-transformer model into ChromaDB, and answers plain-language questions with a grounded LLM call that can only draw on retrieved context, never outside knowledge.",
                    { media: "embed", url: "https://drive.google.com/file/d/1GkyZjLBVZAPScgDx0SGT0mjGKVebX6Jb/preview", label: "Watch demo video" },
                    "The core of the grounding guarantee lives in `ask()`:",
                    {
                        media: "code",
                        code: `MAX_DISTANCE = 0.9
REFUSAL = "I don't have enough information on that."

def ask(query: str, k: int = DEFAULT_TOP_K) -> dict:
    retrieved = retrieve(query, k=k)
    # Keep only chunks that are actually close enough to be relevant context.
    relevant = [c for c in retrieved if c.distance <= MAX_DISTANCE]

    if not relevant:
        return {"answer": REFUSAL, "sources": [], "chunks": [...], "distances": [...]}

    context = _format_context(relevant)
    completion = client.chat.completions.create(
        model=GROQ_MODEL,
        temperature=0.1,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"CONTEXT:\\n{context}\\n\\nQUESTION: {query}"},
        ],
    )
    answer = completion.choices[0].message.content.strip()

    # Source attribution is added from metadata, not trusted to the LLM.
    sources = [] if answer == REFUSAL else dedupe([c.source for c in relevant])
    return {"answer": answer, "sources": sources, "chunks": [...], "distances": [...]}`,
                    },
                    "Two things make this more than \"stuff some text in a prompt\": chunks with a cosine distance above 0.9 are dropped before the model ever sees them, and if nothing survives that filter the system returns the refusal string without calling the LLM at all. Source attribution is also built programmatically from chunk metadata after generation, not left to the model to self-report, so the citation list can't be fabricated.",
                ],
            },
            {
                heading: "What Broke, and Why",
                body: [
                    "The one query that failed end to end was \"What are Professor Z's projects like in CSCI 235?\" The answer text came back correct, but the sources list wrongly included an unrelated professor's file. Root cause: students nickname Professor Zhang \"Z,\" but the indexed chunks use the formal surname, so the nickname query had weak semantic overlap with anything in the index, every retrieved distance rose into the 0.49-0.56 range instead of the usual 0.19-0.39, and a generic, off-topic chunk slipped in just under the 0.9 cutoff. The fix would be a nickname/alias map at query time, or a tighter distance margin so a weak straggler can't make it into the cited sources. I'm keeping this failure case in rather than hiding it, it's the most useful evidence that the grounding mechanism (distance filtering, programmatic citations) does real work, not just looks good on the happy path.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The distinction that matters here isn't \"did I call an LLM,\" it's whether the system can be trusted not to make things up. Dropping low-relevance chunks before generation and building citations from retrieval metadata instead of model output are both structural guarantees rather than prompt-engineering hopes, and the one place it still failed (an aliasing gap, not a prompt failure) shows exactly where the structural guarantee needs to be extended next.",
                ],
            },
        ],
    },
    {
        slug: "fitfindr",
        title: "FitFindr",
        description: "FitFindr: a multi-tool AI agent with a branching planning loop and session-based state management that adapts its output to zero-result searches and empty user data instead of failing silently.",
        images: [fitfindrScreenshotImg],
        video: fitfindrDemoVideo,
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/fitfindr" },
            { label: "View LinkedIn post", url: "https://www.linkedin.com/posts/neessam_agents-aiengineering-python-ugcPost-7472843705268461568-2oqA" },
        ],
        tags: ["AI Engineering", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "Python, Groq (Llama 3.3 70B), Gradio, pytest" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Thrifting well means juggling five apps, guessing whether a price is actually good, and trying to picture how a piece fits with what you already own. I built FitFindr, a multi-tool AI agent, to collapse that into one plain-English request: describe what you're looking for, and the agent finds a matching listing, suggests how to style it against your real wardrobe, and writes a caption ready to post.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "The interesting part isn't any single tool, it's the planning loop in `run_agent()` that decides what to call, in what order, and what to say when something comes up empty, rather than blindly running the same three tools every time:",
                    {
                        media: "code",
                        code: `def run_agent(query: str, wardrobe: dict) -> dict:
    session = _new_session(query, wardrobe)

    parsed = _parse_query(query)          # regex, not an LLM call: fast, deterministic, free
    session["parsed"] = parsed

    results = search_listings(parsed["description"],
                               size=parsed.get("size"),
                               max_price=parsed.get("max_price"))
    session["search_results"] = results

    if not results:
        # Early termination: never call the outfit/caption tools with empty input.
        session["error"] = (
            f'No listings found for "{parsed["description"]}" with {filter_str}. '
            "Try broadening your search..."
        )
        return session

    session["selected_item"] = results[0]
    session["outfit_suggestion"] = suggest_outfit(session["selected_item"], session["wardrobe"])
    session["fit_card"] = create_fit_card(session["outfit_suggestion"], session["selected_item"])
    return session`,
                    },
                    "A zero-results search terminates the run immediately with a specific, actionable error message rather than passing empty data downstream to tools that expect a real listing. An empty wardrobe doesn't crash `suggest_outfit` either, the prompt itself pivots from \"combine these specific pieces\" to general styling advice, so the tool always returns a usable, non-empty suggestion.",
                    "The query parser is a deliberately simple regex, not an LLM call:",
                    {
                        media: "code",
                        code: `size_match = re.search(r'\\bsize\\s+([XSML]+(?:/[XSML]+)?)\\b', query, re.IGNORECASE)
price_match = re.search(r'(?:under|below|max|less\\s+than|<)\\s*\\$?(\\d+(?:\\.\\d+)?)', query, re.IGNORECASE)`,
                    },
                    "That was a deliberate tradeoff for speed, determinism, and zero API cost, at the price of brittleness on phrasing like \"something under thirty dollars in a medium,\" which doesn't parse cleanly. It's the first thing I'd swap for a small LLM-based extractor in a real version.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "An agent is only as trustworthy as its worst-case behavior, not its demo path. The measure of this build isn't \"it works when the search succeeds,\" it's that a zero-result search and an empty wardrobe both produce a specific, useful response instead of an empty string, a crash, or a silently wrong answer.",
                ],
            },
        ],
    },
    {
        slug: "provenance-guard",
        title: "Provenance Guard",
        description: "Provenance Guard: a dual-signal AI content attribution backend combining LLM classification with stylometric heuristics into a calibrated confidence scorer, with a creator appeals workflow and audit log.",
        images: [provenanceGuardCardImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/provenance-guard" },
        ],
        tags: ["AI Engineering", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "Python, Flask, Flask-Limiter, SQLite, Groq (Llama 3.3 70B)" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "A creative writing platform needs a way to flag AI-generated submissions, but a single detection signal is both gameable and prone to false positives, and a false positive (telling a real human writer their own work is \"AI-generated\") is more damaging to trust than a false negative. I built a backend that combines two independent signals into one calibrated confidence score, with an appeals path built in from the start rather than bolted on after complaints.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "Two orthogonal signals feed a single confidence score: an LLM holistic-coherence check (Groq Llama 3.3, catching things like unnaturally uniform rhythm or over-hedged register) and a pure-Python stylometric signal (sentence-length variance, type-token ratio, punctuation density, three surface-level statistics that can catch what the LLM signal misses, and vice versa).",
                    {
                        media: "code",
                        code: `LLM_WEIGHT = 0.60
STYLE_WEIGHT = 0.40

def _logistic_adjust(raw: float) -> float:
    # Mild logistic squeeze: pulls middling scores toward 0.5 to reduce false
    # certainty when one signal misfires, while letting genuine extremes reach the poles.
    k = 8.0
    return round(1.0 / (1.0 + math.exp(-k * (raw - 0.5))), 4)

def compute_confidence(llm_score: float, style_score: float) -> float:
    raw = LLM_WEIGHT * llm_score + STYLE_WEIGHT * style_score
    return _logistic_adjust(raw)

def get_attribution(confidence: float) -> str:
    if confidence >= 0.70: return "likely_ai"
    if confidence >= 0.40: return "uncertain"
    return "likely_human"`,
                    },
                    "The LLM gets 60% of the weight for its richer semantic context; the stylometric signal is a structural corroborating check, not a tiebreaker. The logistic calibration constant was originally spec'd at k=10, but testing showed that was too aggressive, borderline inputs that should land as \"uncertain\" were getting pushed into \"likely_ai\" territory because the curve had too steep a cliff near 0.5. Dropping it to k=8 kept genuine extremes separated while leaving real borderline content in the uncertain zone where it belongs.",
                    "Every attribution decision and every appeal writes to a structured SQLite audit log (event type, confidence, both raw signal scores, status), and the `/appeal` endpoint doesn't auto-reclassify, it flips status to `under_review` and queues it for a human, specifically to prevent an adversarial loop where someone resubmits repeatedly until the algorithm happens to flip.",
                    "Rate limiting on `/submit` is asymmetric on purpose: 10/minute (a burst that tight is clearly automated on a creative-writing platform) but 100/day (generous enough for even a high-volume legitimate creator). A 12-request burst test confirmed the boundary lands exactly where intended: ten 200s followed by two 429s.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The known limitation I documented rather than hid: a non-native English speaker writing in a formal, low-variation register triggers both signals simultaneously (the LLM reads formality as AI-like, the stylometric signal reads low sentence-length variance as AI-like), producing a false positive on entirely human writing. That's the most serious failure mode this design has, and it's exactly the asymmetric harm the whole appeals workflow exists to catch, not a hypothetical edge case.",
                ],
            },
        ],
    },
    {
        slug: "plantadvisor",
        title: "PlantAdvisor",
        description: "PlantAdvisor: a tool-use AI agent that gives grounded houseplant care advice, with a run_agent() loop where the LLM selects and calls lookup/seasonal-context tools.",
        images: [plantadvisorCardImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/plantadvisor-starter" },
        ],
        tags: ["AI Engineering", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "Python, Groq (Llama 3.3 70B, tool-calling), Gradio" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "A generic LLM will happily invent plant-care advice with total confidence, a specific watering schedule for a plant it's never actually looked up, seasonal guidance disconnected from the current season. PlantAdvisor is a tool-using agent built to never do that: it must call real lookup tools and ground every specific claim in what those tools actually return, and it has to say so plainly when a plant isn't in its database rather than making something up.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A standard tool-calling loop where the LLM decides which of two tools to call (`lookup_plant`, `get_seasonal_conditions`), executes them, and only returns a final answer once it's done gathering real data:",
                    {
                        media: "code",
                        code: `for _ in range(MAX_TOOL_ROUNDS):
    response = client.chat.completions.create(
        model=LLM_MODEL, messages=messages, tools=TOOL_DEFINITIONS, tool_choice="auto",
    )
    assistant_message = response.choices[0].message

    if not assistant_message.tool_calls:
        return assistant_message.content or "I couldn't generate a response. Please try again."

    messages.append(assistant_message)  # must be appended BEFORE its tool results

    for tool_call in assistant_message.tool_calls:
        tool_result = dispatch_tool(tool_call.function.name, json.loads(tool_call.function.arguments))
        messages.append({"role": "tool", "tool_call_id": tool_call.id, "content": tool_result})`,
                    },
                    "The part that actually enforces grounding lives in the system prompt, not the loop mechanics: when `lookup_plant` comes back with `found: False`, the model is explicitly told not to invent specific watering schedules, light requirements, or humidity levels as if it had real data, and to fall back to general guidance by plant family (tropical, succulent, fern) instead, citing that it's doing so.",
                    "A hard cap (`MAX_TOOL_ROUNDS`) forces a final text response even if the model tries to keep calling tools indefinitely, so a misbehaving loop degrades to a clear \"reached the tool call limit\" message instead of hanging.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The unglamorous detail that actually matters here: the assistant's tool-call message has to be appended to the conversation history before its tool results are, and tool results have to carry the matching `tool_call_id`, get either of those wrong and the API rejects the whole exchange. It's the kind of correctness detail that's invisible when it works and completely blocking when it doesn't, and it's the difference between an agent loop that's cosmetically correct and one that actually runs.",
                ],
            },
        ],
    },
    {
        slug: "podclassifier",
        title: "PodClassifier",
        description: "PodClassifier: a few-shot podcast-episode classifier using labeled examples as LLM context, with a held-out test set and a dedicated evaluation script.",
        images: [podclassifierCardImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/podclassifier-AI" },
        ],
        tags: ["AI Engineering", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "Python, Groq (Llama 3.3 70B), few-shot prompting" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Podcast episodes come in a handful of structural formats (interview, solo, panel, narrative) that matter for discovery and recommendation, but there's no labeled dataset of episode descriptions to fine-tune on. I built a few-shot classifier that uses a small set of hand-labeled examples as in-context training data instead, then stress-tested how sensitive the classifier is to how those examples are chosen and ordered.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "`build_few_shot_prompt()` assembles a prompt from labeled training episodes plus the new episode to classify, with two configurable challenge parameters layered on top of the base few-shot design:",
                    {
                        media: "code",
                        code: `def build_few_shot_prompt(labeled_examples, description, max_per_class=None, example_order="original"):
    # Challenge 1: cap how many examples per class are shown
    if max_per_class is not None:
        per_class = defaultdict(list)
        for ex in labeled_examples:
            per_class[ex["label"]].append(ex)
        labeled_examples = []
        for label in VALID_LABELS:
            labeled_examples.extend(per_class[label][:max_per_class])

    # Challenge 2: reorder examples — original / random / reversed / interleaved
    if example_order == "interleaved":
        per_class = defaultdict(list)
        for ex in labeled_examples:
            per_class[ex["label"]].append(ex)
        interleaved = []
        max_len = max((len(v) for v in per_class.values()), default=0)
        for i in range(max_len):
            for label in VALID_LABELS:
                if i < len(per_class[label]):
                    interleaved.append(per_class[label][i])
        labeled_examples = interleaved
    # ... "random" and "reversed" handled the same way`,
                    },
                    "The classifier itself parses a strict three-line output format (`LABEL:`, `CONFIDENCE:`, `REASONING:`) and fails safe rather than crashing on a malformed model response:",
                    {
                        media: "code",
                        code: `def classify_episode(description, labeled_examples, max_per_class=None, example_order="original"):
    try:
        prompt = build_few_shot_prompt(labeled_examples, description, max_per_class, example_order)
        response = client.chat.completions.create(model=LLM_MODEL, messages=[{"role": "user", "content": prompt}])
        # ... parse LABEL / CONFIDENCE / REASONING line by line, defaulting to "unknown" on a bad parse
    except Exception as e:
        return {"label": "unknown", "reasoning": f"Error during classification: {e}", "confidence": None}`,
                    },
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "Two variables that look cosmetic, how many examples per class the prompt shows and what order they appear in, are actually part of the classifier's behavior, not just its presentation. Building both as first-class, testable parameters (rather than hardcoding one fixed set of examples) turns \"does example order matter?\" from a guess into something you can actually measure by rerunning the same evaluation set with each ordering strategy.",
                ],
            },
        ],
    },
    {
        slug: "simplgate",
        title: "Simplgate",
        description: "Simplgate: a B2B SaaS platform for digital content gating, founded and built solo, owning the SQL schema, API architecture, frontend, and deployment end-to-end.",
        // Portfolio-grid card thumbnail only; both screenshots and the demo video are placed
        // inline in "What I Built" below.
        images: [simplgateUploadFormImg],
        links: [
            { label: "View live site", url: "https://simplgate.com" },
            { label: "View on GitHub", url: "https://github.com/neessampbc/simplgate" },
        ],
        tags: ["Full-Stack", "DevOps", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, founded and built solo, open source" },
            { label: "Stack", value: "Full-stack (SQL schema, API, frontend, deployment)" },
            { label: "Live", value: "simplgate.com" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "A B2B SaaS platform for digital content gating needed to exist end to end, not just a frontend demo, meaning a real schema for tracking gated content and access, an API layer to serve it, a working frontend for both the content owner and the end viewer, and an actual deployment pipeline, all owned solo.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "The two screens below are real product UI: a content-upload form for the owner side of the platform, and a share/analytics view showing how gated content performs once it's live.",
                    {
                        media: "images",
                        items: [
                            { src: simplgateUploadFormImg, alt: "Simplgate content-upload form for the platform owner" },
                            { src: simplgateShareAnalyticsImg, alt: "Simplgate share and analytics view for gated content" },
                        ],
                    },
                    { media: "video", src: simplgateDemoVideo },
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "Owning the schema, API, frontend, and deployment solo (rather than one layer of a team-built product) means every architectural decision, how gated content and access records relate, how analytics get computed and served, traces back to a single point of accountability.",
                ],
            },
        ],
    },
    {
        slug: "order-growth-partners",
        title: "Order Growth Partners, a Live Lead-Gen Audit Tool for Local Restaurants",
        description: "Order Growth Partners: a solo-built B2B lead-generation tool that scores a restaurant's online presence in real time (Google Business Profile, site speed/SEO, review standing) and converts the result into a sales conversation.",
        images: [ogpHeroImg],
        links: [
            { label: "View live site", url: "https://ordergrowthpartners.com" },
            { label: "View on GitHub", url: "https://github.com/neessampbc/ogp" },
        ],
        tags: ["Full-Stack", "Backend", "Marketing", "Independent", "Case Study"],
        meta: [
            { label: "Type", value: "Independent project, founded and built solo" },
            { label: "Stack", value: "Node.js (no framework), Google Places API, PageSpeed Insights API, Google Sheets API, pdfkit, deployed on Railway" },
            { label: "Live", value: "ordergrowthpartners.com" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "A local restaurant or deli owner usually has no idea why online orders are down, missing listings, a slow or nonexistent website, or too few reviews compared to the place down the block all look identical from the inside: fewer orders, no clear cause. Order Growth Partners needed an instant, credible way to show an owner exactly what's costing them, backed by real data rather than a generic sales pitch, and turn that into a conversation rather than a cold pitch.",
                    { media: "images", items: [{ src: ogpScanningImg, alt: "Order Growth Partners live scan in progress against a real business, pulling Google Business Profile data, comparing nearby competitors, and testing site speed" }] },
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A Node server with no framework on top of it, running on Railway, that fans out to three Google APIs per scan: Places Autocomplete (New) for the search box, Place Details with an explicit field mask for the business's own data, and PageSpeed Insights for the linked website's SEO and mobile performance. The results feed a scoring engine I wrote that grades the business 0-100 across three weighted categories, Search Results (40 pts: SEO + performance), Guest Experience (40 pts: rating, review volume vs. nearby competitors, photo count), and Local Listings (20 pts: profile completeness plus a manually-flagged delivery-app check, since no public API exposes that signal). The screenshot below is a real run against Katz's Delicatessen, an actual NYC business, not a mocked result.",
                    { media: "images", items: [{ src: ogpResultsImg, alt: "Completed audit result for a real business showing a 19/100 score, estimated monthly lost orders, and a category breakdown" }] },
                    "Getting a lead from a completed scan to something the sales team can act on meant two more pieces. First, a branded PDF report rendered server-side with pdfkit (no headless browser, deliberately, to stay light on a small Railway instance) and streamed directly from a stateless, idempotent endpoint, which means it can be used directly as a Twilio MediaUrl: Twilio fetches the PDF itself when texting it out, no separate upload step. Second, captured leads get appended to a Google Sheet through a hand-signed service-account JWT rather than the `googleapis` SDK:",
                    {
                        media: "code",
                        code: `function signServiceAccountJwt(creds) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claims = {
    iss: creds.client_email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  };
  const signingInput = \`\${base64url(Buffer.from(JSON.stringify(header)))}.\${base64url(Buffer.from(JSON.stringify(claims)))}\`;
  const signature = crypto.sign('RSA-SHA256', Buffer.from(signingInput), creds.private_key);
  return \`\${signingInput}.\${base64url(signature)}\`;
}`,
                    },
                    "That JWT gets traded for a short-lived OAuth access token (cached until 30 seconds before expiry) and used to call the Sheets API directly. The public-facing scan endpoint also fans out to paid Google APIs on every request, so it carries a small in-memory sliding-window rate limiter per IP per route, an open endpoint that costs real money per call needs *some* abuse ceiling even at MVP scope.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "This is a real product decision stack, not just a script: hand-rolling the JWT signing instead of pulling in `googleapis` keeps the deploy small and the auth flow fully understood rather than delegated to a library; generating the PDF without a headless browser is a deliberate resource tradeoff for a small hosting instance; and the rate limiter exists because a public endpoint that calls paid APIs is a cost surface, not just a feature. Owning the whole chain solo, from the live Google API integration through the scoring rubric through the PDF/WhatsApp handoff to a sales team, is the same kind of end-to-end ownership as Simplgate, but built around a real go-to-market mechanism (a free audit that converts into a sales lead) instead of a standalone SaaS product.",
                ],
            },
        ],
    },
    {
        slug: "network-pathfinding",
        title: "Network Pathfinding",
        description: "Network Pathfinding: a CLI toolkit in C++ for directed weighted graphs supporting adjacency queries and Dijkstra's shortest-path routing with a heap-backed priority queue.",
        images: [networkPathfindingDemoGif, "https://opengraph.githubassets.com/1/neessampbc/network-pathfinding"],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/network-pathfinding" },
            { label: "View LinkedIn post", url: "https://www.linkedin.com/posts/neessam_cplusplus-algorithms-datastructures-activity-7460430768809541633-43vx" },
        ],
        tags: ["C++", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "C++17, Makefile" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "A CLI toolkit for directed, weighted graphs needed two distinct capabilities built cleanly on the same underlying graph representation: fast adjacency queries (does an edge exist, what's its weight) and full single-source shortest-path routing, with actual path reconstruction, not just distances.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "Dijkstra's algorithm with a heap-backed priority queue for shortest paths, plus a separate adjacency-query tool over the same graph file format. The path-reconstruction logic walks the previous array built during Dijkstra's run and rebuilds the actual vertex sequence, not just the total cost:",
                    {
                        media: "code",
                        code: `static vector<int> buildPath(int target, const vector<int> &previous, int start) {
    vector<int> reversed_path;
    int current = target;

    while (current != start) {
        reversed_path.push_back(current);
        current = previous[current];
        if (current == -1) {
            return {};   // unreachable
        }
    }
    reversed_path.push_back(start);

    vector<int> path;
    for (int i = static_cast<int>(reversed_path.size()) - 1; i >= 0; --i) {
        path.push_back(reversed_path[i]);
    }
    return path;
}

int pathfindDriver(int argc, char **argv) {
    Graph graph;
    graph.loadFromFile(argv[1]);
    const int start_vertex = stoi(argv[2]);

    vector<double> distances;
    vector<int> previous;
    graph.dijkstra(start_vertex, distances, previous);

    for (int target = 1; target <= graph.numberOfVertices(); ++target) {
        if (distances[target] == numeric_limits<double>::infinity()) {
            cout << target << ": not_possible\\n";
            continue;
        }
        const vector<int> path = buildPath(target, previous, start_vertex);
        // print path vertices + total cost
    }
}`,
                    },
                    "Real output from the tool, source vertex 1:",
                    {
                        media: "code",
                        code: `1: 1 cost: 0.0
2: 1 2 cost: 2.0
3: 1 4 3 cost: 3.0
4: 1 4 cost: 1.0
5: 1 4 5 cost: 3.0
6: 1 4 7 6 cost: 6.0
7: 1 4 7 cost: 5.0`,
                    },
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "buildPath() handles the unreachable case as a first-class outcome (returning an empty path rather than a partial or wrong one) instead of assuming every vertex has a path from the source. Deterministic output ordering (vertex 1 through N, every time) also made this straightforward to verify against expected output files, correctness wasn't just \"looks right,\" it was checkable line by line.",
                ],
            },
        ],
    },
    {
        slug: "streaming-leaderboard-engine",
        title: "Streaming Leaderboard Engine",
        description: "Streaming Leaderboard Engine: a top-k player ranking engine in C++ using heap-based offline/online algorithms with quickselect/quicksort optimization.",
        images: [streamingLeaderboardCardImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/streaming-leaderboard-engine" },
        ],
        tags: ["C++", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "C++17" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Ranking the top players in a live game needs two very different solutions depending on whether the full player list is known upfront (offline) or arriving one at a time from a stream with no fixed end (online), and a naive \"resort everything on every new arrival\" approach doesn't scale to a live stream.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "Two offline algorithms (an early-stopping heapsort and a quickselect/quicksort hybrid, both selecting and sorting the top 10% in place) and one online algorithm that maintains a running top-k over a live stream using a fixed-capacity min-heap, without ever holding the full stream in memory. The core primitive both approaches share is `replaceMin()`, a from-scratch percolate-down adapted for iterator-based, 0-indexed heaps:",
                    {
                        media: "code",
                        code: `template <typename Iterator>
void replaceMin(Iterator begin, Iterator end, const Player& newPlayer) {
    *begin = newPlayer;   // overwrite the root (current minimum)

    auto size = std::distance(begin, end);
    using diff_t = decltype(size);
    diff_t hole = 0;

    while (true) {
        diff_t left = 2 * hole + 1, right = 2 * hole + 2, smallest = hole;

        if (left  < size && *(begin + left)  < *(begin + smallest)) smallest = left;
        if (right < size && *(begin + right) < *(begin + smallest)) smallest = right;

        if (smallest == hole) break;   // heap property restored

        std::iter_swap(begin + hole, begin + smallest);
        hole = smallest;
    }
}`,
                    },
                    "For the streaming case, `rankIncoming()` keeps a fixed-capacity min-heap of size `reporting_interval`: every new player from the stream who beats the current heap minimum triggers a `replaceMin()` call, and the code records a cutoff (the minimum level required to be in the tracked set) every time the running count hits a milestone, plus one final cutoff after the very last player, regardless of whether that count lands on a clean interval boundary.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The offline and online algorithms solve the same conceptual problem (top-k ranking) but have fundamentally different constraints, offline can freely re-sort the whole dataset, online can never look back at what it already discarded from the heap. Sharing the single `replaceMin()` primitive across both, rather than writing two unrelated implementations, keeps the actual heap-maintenance logic in one place while letting each mode's driver logic (batch sort vs. streaming milestone tracking) stay separate.",
                ],
            },
        ],
    },
    {
        slug: "points2d",
        title: "Points2D",
        description: "Points2D: manual memory management for a templated 2D point container in C++, including the Rule of Five, move semantics, and the copy-and-swap idiom.",
        images: [points2dCardImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/cpp-big-five-points2d" },
        ],
        tags: ["C++", "Independent", "Open Source"],
        meta: [
            { label: "Type", value: "Independent project, open source" },
            { label: "Stack", value: "C++, template programming" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Managing a dynamically-allocated, templated container of 2D points with raw pointers (no std::vector, no smart pointers) means every one of C++'s \"Rule of Five\" special member functions has to be implemented correctly by hand, or the class leaks memory, double-frees, or silently corrupts state on copy.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A templated `Points2D<Object>` class implementing all five special member functions plus operator overloading (`<<`, `>>`, `+`, `[]`), using the copy-and-swap idiom for exception-safe copy assignment:",
                    {
                        media: "code",
                        code: `// Copy assignment via copy-and-swap: exception-safe, no manual cleanup needed.
Points2D& operator=(const Points2D &rhs) {
    Points2D copy = rhs;        // deep copy via copy constructor
    std::swap(*this, copy);     // swap with temporary; temporary's destructor cleans up old data
    return *this;
}

// Move constructor: steal rhs's pointer, leave rhs in a valid empty state.
Points2D(Points2D &&rhs) : sequence_{rhs.sequence_}, size_{rhs.size_} {
    rhs.sequence_ = nullptr;
    rhs.size_ = 0;
}

// Move assignment: swap members so rhs receives *this's old data (not zeroed out).
Points2D& operator=(Points2D &&rhs) {
    std::swap(size_, rhs.size_);
    std::swap(sequence_, rhs.sequence_);
    return *this;
}`,
                    },
                    "Element-wise addition (`operator+`) handles mismatched sequence lengths explicitly rather than requiring equal sizes, extra points from the longer sequence get appended unchanged rather than the operation failing or truncating:",
                    {
                        media: "code",
                        code: `friend Points2D operator+(const Points2D &c1, const Points2D &c2) {
    Points2D result;
    const size_t max_size = std::max(c1.size_, c2.size_);
    const size_t min_size = std::min(c1.size_, c2.size_);
    result.size_ = max_size;
    result.sequence_ = new std::array<Object, 2>[max_size];

    for (size_t i = 0; i < min_size; ++i) {
        result.sequence_[i][0] = c1.sequence_[i][0] + c2.sequence_[i][0];
        result.sequence_[i][1] = c1.sequence_[i][1] + c2.sequence_[i][1];
    }
    const Points2D &larger = (c1.size_ > c2.size_) ? c1 : c2;
    for (size_t i = min_size; i < max_size; ++i) {
        result.sequence_[i] = larger.sequence_[i];   // append the extra points unchanged
    }
    return result;
}`,
                    },
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "The move assignment operator's choice to swap (rather than just steal-and-null rhs) is the detail that shows real understanding of the Rule of Five, not just a memorized template: swapping means rhs receives *this's old data and its destructor cleans it up naturally when it goes out of scope, so there's no separate manual delete path to get wrong. That's the difference between code that happens to pass a test input and code that's actually exception-safe and leak-free under the standard the Rule of Five exists to enforce.",
                ],
            },
        ],
    },
    {
        slug: "f4e-events-site",
        title: "Food4Education donor event dashboard",
        description: "Food4Education donor event dashboard: a React/Node.js internal tool giving high-value donors access to exclusive events and campaign data.",
        // Live screenshot of events.food4education.org (Aug 2026), cropped to the hero section
        // (logo, headline, CTA) to avoid a broken hero image the live site itself currently serves.
        images: [f4eEventsSiteHomeImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/f4e-events-site" },
            { label: "View live site", url: "https://events.food4education.org" },
        ],
        tags: ["Food4Education", "Full-Stack", "Open Source"],
        meta: [
            { label: "Type", value: "Food4Education, internal tool" },
            { label: "Stack", value: "React + Vite" },
            { label: "Live", value: "events.food4education.org" },
        ],
        sections: [
            {
                heading: "The Problem",
                body: [
                    "Food4Education's high-value donors needed a dedicated place to access exclusive events and campaign data, rather than that information being scattered across email threads and one-off PDFs.",
                ],
            },
            {
                heading: "What I Built",
                body: [
                    "A React/Vite internal site with real, distinct routes for the actual use cases: a home page, an events page, a contact page, and a dedicated event-recap page (`CMEventRecap.jsx`), confirming this is a real multi-page donor-facing tool rather than a single static page.",
                ],
            },
            {
                heading: "Why It Matters",
                body: [
                    "Giving major donors their own dedicated event experience, rather than routing them through the same public-facing site as a general visitor, treats the relationship as one worth a purpose-built surface.",
                ],
            },
        ],
    },
    {
        slug: "progress-reports",
        title: "Food4Education donor progress reporting site",
        description: "Donor progress reporting site for Food4Education, personalized progress pages for major donors built and maintained end-to-end.",
        // Live screenshot instead of the GitHub opengraph placeholder: that external image
        // started intermittently 429ing (GitHub rate-limits its social-preview generator),
        // leaving this card blank, so it's replaced with a real, reliable local asset.
        images: [f4eProgressReportCoverImg],
        links: [
            { label: "View on GitHub", url: "https://github.com/neessampbc/progress-reports" },
            { label: "View live site", url: "https://progress.food4education.org/chris-martin/" },
        ],
        tags: ["Food4Education", "Full-Stack", "Open Source"],
        meta: [],
        sections: [],
    },
];

const contactConfig = {
    YOUR_EMAIL: "neesssam@gmail.com",
    YOUR_FONE: "(302) 666-3474",
    description: "I'm always open to talking about new roles, collaborations, or projects. Email is the fastest way to reach me.",
    // EmailJS (see src/pages/contact/index.js for the send call). Never put the EmailJS
    // Private Key/Access Token here, this file ships to the client.
    YOUR_SERVICE_ID: "service_kcd8l0p",
    YOUR_TEMPLATE_ID: "template_41shc6o",
    YOUR_USER_ID: "mFK0UZSnZxx-l2tXS",
};

const socialprofils = {
    github: "https://github.com/neessampbc",
    linkedin: "https://linkedin.com/in/neessam",
};
export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};