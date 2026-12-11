// ═══════════════════════════════════════════
//  data.js — All static content / data arrays
// ═══════════════════════════════════════════

const PROJECTS = [
    // ── Web Development
    // NOTE: the home page "Selected Projects" cards open projects by their
    // position in this list (openModal(n) in index.html). If you add or move
    // a project above Impackful K9, update those numbers too.

    // ── Ieru
    //    TO FILL IN: [LIVE URL], [GITHUB URL or "private repo"], [SCREENSHOTS]
    //    • Live site: replace '[LIVE URL]' below (e.g. https://learn-with-ieru.pages.dev)
    //    • Code: replace '[GITHUB URL or "private repo"]' with the GitHub URL,
    //      or with exactly 'private repo' to hide the "View code" button.
    //    • [SCREENSHOTS]: add these files to public/assets/works/ieru/
    //      (hero.png, dashboard.png, lesson.png, kana.png, jlpt-results.png, dark-mode.png)
    {
        cat: 'Full-Stack',
        tab: 'web',
        title: 'Ieru',
        subtitle: 'Learn Japanese by saying it out loud.',
        images: [
            'assets/works/ieru/hero.png',          // [SCREENSHOTS] phone mockup of a speaking question
            'assets/works/ieru/dashboard.png',     // [SCREENSHOTS] dashboard
            'assets/works/ieru/lesson.png',        // [SCREENSHOTS] lesson grammar note
            'assets/works/ieru/kana.png',          // [SCREENSHOTS] kana chart
            'assets/works/ieru/jlpt-results.png',  // [SCREENSHOTS] JLPT mock exam results
            'assets/works/ieru/dark-mode.png'      // [SCREENSHOTS] dark mode
        ],
        galleryFit: 'contain',
        desc: `Ieru is a Japanese learning web app where you speak every answer out loud instead of tapping. It pairs plain-language grammar lessons with Anki-style spaced repetition, free hiragana and katakana courses, and timed JLPT mock exams.`,
        sections: [
            {
                meta: [
                    { label: 'Role', value: 'Solo product designer and full-stack developer: product, UX/UI, content, front end, database, security, deployment' },
                    { label: 'Timeline', value: 'June 2026 – present, launched December 2026' },
                    { label: 'Type', value: 'Progressive web app (installable, works on phone and desktop)' },
                    { label: 'Status', value: 'Live. Free core, with paid JLPT courses being prepared' }
                ]
            },
            {
                heading: 'Overview',
                text: [
                    'Ieru (言える) is Japanese for "can say" or "able to say it." I designed and built it on my own, from the product idea and curriculum to the database, security and deployment.',
                    'Most language apps let you tap your way through lessons, so learners can recognise Japanese but freeze when they have to say it. Ieru flips that: every practice question is answered by speaking, using the browser\'s speech recognition, or by typing in kana or romaji as a fallback. Each lesson explains the grammar first in plain English with examples, then drills it. Everything you learn becomes a flashcard scheduled with an Anki-style spaced repetition algorithm, so reviews come back right before you\'d forget them.',
                    'Learners can start as a guest with no sign-up. Their progress is kept in the browser and moves to their account if they register later. Daily goals, XP and streaks build a habit, and a dashboard shows what\'s due, accuracy and progress through the course path.',
                    'It works as an installable app on phone and desktop today. A native iOS and Android release is planned, and a waitlist is open for it.'
                ]
            },
            {
                heading: 'Features',
                list: [
                    '<strong>Speak-to-answer practice:</strong> Japanese speech recognition (Web Speech API, <code>ja-JP</code>) with answer checking. The checker normalises kana, katakana and romaji, and accepts accepted variants. Typed input is always available as a fallback.',
                    '<strong>Grammar-first lessons:</strong> 30 lessons across 7 units (verbs, particles, everyday phrases, numbers, adjectives, te-form, wants), with about 300 practice cards and explanation notes.',
                    '<strong>Spaced repetition:</strong> my own implementation of an SM-2 (Anki-style) scheduler with Again / Hard / Good / Easy ratings, ease factors, lapses and due queues. Written as pure functions with unit tests.',
                    '<strong>Free hiragana &amp; katakana track:</strong> study hiragana only, katakana only, or both combined (45 sets). Multiple-choice options deliberately include look-alike characters (シ/ツ, ソ/ン).',
                    '<strong>Kanji track:</strong> kanji sets that unlock as the learner progresses through the main course.',
                    '<strong>JLPT prep (N5–N1):</strong> paid course pages with timed mock exams that mirror the real test sections. They include listening questions read by text-to-speech with limited replays, scoring per section, a pass/fail result, retakes that draw different questions, and an answer review with explanations. The N5 question bank has 108 questions.',
                    '<strong>Accounts &amp; sync:</strong> email/password and Google sign-in, cross-device sync, guest mode with migration of guest progress into a new account, and in-app account deletion.',
                    '<strong>Promo/course codes:</strong> redeemable codes that unlock Premium or a JLPT course, validated server-side.',
                    '<strong>Habit features:</strong> daily XP goals, streaks, retention stats.',
                    '<strong>"Report a problem":</strong> in-app feedback for wrong answers, audio issues, bugs or ideas. It records which lesson or question the learner was on.',
                    '<strong>Phone app waitlist:</strong> learners leave their email to be told when the App Store / Google Play apps launch.',
                    '<strong>Design:</strong> light, dark and system themes; mobile-first; accessible (keyboard focus handling, ARIA roles, contrast-checked colour tokens); installable PWA with a service worker.'
                ]
            },
            {
                heading: 'Challenges & Solutions',
                list: [
                    '<strong>Security by default:</strong> every table uses Row Level Security, so users can only read or write their own rows. Paid access (Premium, JLPT courses) can only be granted server-side, and promo codes are checked in a locked-down database function with attempt limits. I later revoked every database privilege the app doesn\'t use as a second line of defence, and only the public anon key ever reaches the browser.',
                    '<strong>Offline-friendly guest mode:</strong> a single store interface with two backends, local (browser storage) and remote (Supabase). The UI doesn\'t care which one it\'s using, and guest progress migrates into an account on sign-up.',
                    '<strong>Spaced repetition engine:</strong> SM-2 written as pure, unit-tested functions, shared across the main course, kana and kanji. Kana cards learned in one mode count in the others.',
                    '<strong>Error reporting that survives ad blockers:</strong> Sentry is lazy-loaded with named imports, which cut its bundle from about 151 KB to 33 KB gzipped. Reports go through a same-origin tunnel that only forwards to my Sentry project, and learner feedback shows "sent" only after delivery is confirmed.',
                    '<strong>Privacy-first:</strong> no audio is recorded or stored, PII is stripped from error reports, accounts can be fully self-deleted, and the privacy policy is written in plain language (Philippine Data Privacy Act).'
                ]
            },
            {
                heading: 'Tech Stack',
                list: [
                    '<strong>Front end:</strong> vanilla JavaScript (ES modules), no framework; my own small DOM helper, hash-free screen router and session engine; Vite 5 for builds.',
                    '<strong>Styling:</strong> hand-written CSS with design tokens (CSS custom properties) for colour, type, spacing and dark mode. Fonts: Bricolage Grotesque, Lexend, Noto Sans JP.',
                    '<strong>Speech:</strong> Web Speech API (SpeechRecognition for answers, SpeechSynthesis for JLPT listening audio), plus custom kana/romaji normalisers for checking answers.',
                    '<strong>Back end:</strong> Supabase — PostgreSQL with Row Level Security on every table, Supabase Auth (email + Google OAuth), a SECURITY DEFINER Postgres function for code redemption, a Deno Edge Function for secure account deletion, and SQL migrations.',
                    '<strong>Hosting:</strong> Cloudflare Pages, with a Cloudflare Pages Function used as an error-reporting tunnel.',
                    '<strong>Monitoring:</strong> Sentry. It is lazy-loaded, PII is scrubbed before sending, and reports go through a first-party tunnel so ad blockers don\'t drop them.',
                    '<strong>Testing &amp; tooling:</strong> Node\'s built-in test runner for engine unit tests (scheduler, answer checking, course logic); Playwright for end-to-end checks and screenshots in light and dark mode; GitHub Actions (scheduled keep-alive job); Git/GitHub pull-request workflow.'
                ]
            }
        ],
        links: [
            { label: 'Visit live site', url: '[LIVE URL]' },
            { label: 'View code', url: '[GITHUB URL or "private repo"]', hideIf: 'private repo' }
        ],
        tags: ['JavaScript', 'Vite', 'HTML/CSS', 'Design systems', 'Accessibility', 'PWA', 'Web Speech API', 'Supabase', 'PostgreSQL', 'Row Level Security', 'Auth / OAuth', 'Edge Functions (Deno)', 'Cloudflare Pages', 'Sentry', 'Playwright', 'Unit testing', 'UX/UI design', 'Product design', 'Content design (Japanese curriculum)']
    },

    // ── Stamped
    //    Card thumbnail uses the live site's og.jpg until you add your own.
    //    Placeholder media — add these to public/assets/works/stamped/:
    //      hero.png (phone mockup of the flight video; falls back to og.jpg until added)
    //      demo.mp4 (plane flying — autoplays muted & looped), recap.png, editor.png
    {
        cat: 'Front-End',
        link: 'https://stampedbygab.vercel.app',
        tab: 'web',
        title: 'Stamped',
        subtitle: 'Your year of travel, as a flight video.',
        coverImage: 'https://stampedbygab.vercel.app/og.jpg',
        images: ['assets/works/stamped/hero.png'],
        fallbackImage: 'https://stampedbygab.vercel.app/og.jpg',
        desc: `Stamped turns the places you visited this year into a shareable flight video and recap image for TikTok and Reels. Add your countries, cities, islands and mountains, and watch a little plane fly your year across a 3D globe — all in the browser, no sign-up, and your photos never leave your phone.`,
        sections: [
            {
                meta: [
                    { label: 'Role', value: 'Solo — product idea, design, development, data and launch' },
                    { label: 'Year', value: '2026' },
                    { label: 'Type', value: 'Web app (mobile-first, works on desktop)' },
                    { label: 'Status', value: 'Live' }
                ]
            },
            {
                heading: 'Overview',
                text: [
                    'Every December everyone posts a "year in review," but travel recaps usually mean hours in a video editor. Stamped makes one in about a minute. You type the places you went — from Tokyo to Mt Pulag — pick the months, add a few photos, and Stamped renders a flight video where a plane flies between your stops on a 3D globe, landing with a pin, a flag card and polaroids of your photos. It also creates a recap image with your route, the list of places, months and total kilometres flown.',
                    'It\'s built for Filipino travelers first: the search knows Philippine provinces, towns, islands, mountains, falls and beaches (La Union, Siargao, Siquijor, Camiguin, Baguio spots, Mt Pulag, Mt Mariglem and thousands more), while still covering cities and countries worldwide.',
                    'Everything runs in the browser. There is no backend and no account, and photos are processed on the device and never uploaded.'
                ]
            },
            {
                heading: 'See It in Action',
                figures: [
                    { video: 'assets/works/stamped/demo.mp4', caption: 'A little plane flying a year of travel across the 3D globe.', fit: 'contain' },
                    { src: 'assets/works/stamped/recap.png', caption: 'The recap image: route, places, months and total kilometres flown.', fit: 'contain' },
                    { src: 'assets/works/stamped/editor.png', caption: 'The trip editor.' }
                ]
            },
            {
                heading: 'Key Features',
                list: [
                    'One search box for countries, cities, provinces and tourist spots; accent-insensitive, ranks bigger and Philippine places first, understands "Baguio, PH"-style queries; data lazy-loads on first use',
                    'Trip editor: drag-and-drop reordering (mouse + touch), up/down buttons, optional month per stop, "Sort by month," live summary ("1 country · 4 spots · 2,963 km")',
                    'Up to 3 photos per stop, shown as polaroids in the video and as thumbnails in the recap',
                    'Optional "Start &amp; end at home" with a separate home location; the flight takes off from and returns to home',
                    '3D globe flight animation: camera frames each leg, the plane flies an arc with a dotted trail, visited countries fill in, short hops pan instead of fly',
                    '3 themes (Day, Night, Pastel); 3 sizes (9:16, 4:5, 1:1); 3 lengths (Quick ~15s, Normal ~30s, Long ~60s)',
                    'Video export to MP4 rendered offline frame-by-frame with a real progress bar (with a real-time recording fallback for older browsers)',
                    'Recap image export (PNG)',
                    'Share via the native share sheet, with download fallback',
                    'Share link that encodes the whole trip in the URL (no photos) so friends can watch it in their browser',
                    'Trip auto-saved on the device',
                    'Accessible and mobile-first: labels, keyboard support, 44px touch targets, works down to 360px wide, respects reduced-motion',
                    'Growth features: watermarked preview, a "follow to unlock" step before the first download (honor system), share prompt with hashtag, analytics events (no personal or place data collected)'
                ]
            },
            {
                heading: 'How It\'s Built',
                list: [
                    'One deterministic timeline function drives both the live preview and the video export, so what you preview is exactly what you download',
                    'Videos are rendered offline at full resolution (e.g. 1080×1920) on an off-screen globe and encoded frame-by-frame, instead of screen-recording',
                    '~30,000-place search index shipped as a ~700 KB gzipped file, loaded only when the search box is first used, with content-hash cache busting',
                    'Privacy by design: photos are resized on-device (which also strips location metadata) and never leave the browser',
                    'No backend at all — free to host and scales with no per-user cost'
                ]
            },
            {
                heading: 'Tech Stack',
                list: [
                    'Vite (build tool) + vanilla JavaScript (ES modules), no framework',
                    'globe.gl + three.js (WebGL 3D globe, custom three.js lines/pins for the flight trail)',
                    'WebCodecs VideoEncoder + mp4-muxer for in-browser MP4 encoding; MediaRecorder fallback',
                    'Canvas 2D for overlays, polaroids, intro/outro cards and the recap image',
                    'IndexedDB (photos) and localStorage (trip) for on-device storage',
                    'Web Share API, Clipboard API, DecompressionStream (with fflate fallback) for the gzipped place data',
                    'Node.js data pipeline that builds the place database from GeoNames (cities, Philippine provinces/municipalities, natural features) plus a hand-curated list of popular Philippine spots',
                    'Natural Earth country shapes (world-atlas + topojson-client); NASA Blue Marble / Black Marble textures, bundled locally',
                    'Vercel (static hosting) + Vercel Web Analytics',
                    'Playwright for automated browser testing during development',
                    'Fonts: Fraunces + DM Sans'
                ]
            },
            {
                heading: 'Design',
                text: 'Warm, playful "travel stamp" look: cream background, ink navy, pink and butter-yellow accents, serif display headings (Fraunces) with a clean sans (DM Sans), rounded cards and pill buttons.'
            },
            {
                heading: 'Follow Along',
                text: 'TikTok <a href="https://www.tiktok.com/@bitsofgab" target="_blank" rel="noopener">@bitsofgab</a> · Instagram <a href="https://www.instagram.com/bitsofgab_" target="_blank" rel="noopener">@bitsofgab_</a> · #StampedByGab'
            },
            {
                small: true,
                text: 'City data © GeoNames (CC BY 4.0) · Country shapes: Natural Earth · Earth imagery: NASA Blue Marble / Black Marble · Globe: globe.gl'
            }
        ],
        links: [
            { label: 'Try it live', url: 'https://stampedbygab.vercel.app' }
        ],
        tags: ['Web app', 'JavaScript', 'WebGL', 'three.js', 'globe.gl', 'WebCodecs', 'Canvas', 'Vite', 'Vercel', 'data visualization', 'maps', 'travel', 'video generation', 'privacy-first', 'mobile-first', 'Philippines']
    },

    // ── Impackful K9
    {
        cat: 'Full-Stack',
        link: 'https://impackfulk9.vercel.app/',
        tab: 'web',
        title: 'Impackful K9',
        images: ['images/proj2.jpg'],
        desc: `Impackful K9 is a full brand website for a dog training company based in the Lower Mainland, BC. Built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools — the site is architected as a multi-page SPA using a custom partial injection system that dynamically fetches and renders HTML sections at runtime.

        The experience opens with a cinematic video intro and a light-burst transition before presenting a crossroads screen where visitors choose how they'd like to explore the site. From there, a fully scrollable editorial layout walks visitors through the brand story: the life they're training for, why most training doesn't stick, and the philosophy behind The Mindful Method™.

        Key technical highlights include a custom light/dark theme system using CSS custom properties, a dual-logo swap tied to the active theme, a pill-shaped floating navigation with a sliding active indicator, scroll-triggered reveal animations via IntersectionObserver, and a mobile-responsive layout with a separate hero image and gradient adaptation for smaller screens.

        Planned expansions include an integrated online shop and an AI-powered chatbot to help visitors find the right training program — turning the site from a brand presence into a full client acquisition and sales system.`,
        tags: ['C#', 'ASP.NET MVC', 'JavaScript', 'HTML5', 'CSS3', 'SQL SSMS', 'Jira', 'Figma']
    },
    {
        cat: 'Front-End',
        link: 'https://dev.mem.me/',
        tab: 'web',
        title: 'Mem.me',
        images: ['images/proj1.jpg', 'images/proj1.1.jpg', 'images/proj1.2.jpg', 'images/proj1.3.jpg'],
        desc: `Designed a web platform that is designed to make memorization effortless — helping users learn lyrics, vocabulary, scientific terms, and more anytime, anywhere through a simple and accessible experience.`,
        tags: ['Vue.js', 'HTML5', 'CSS3', 'JavaScript']
    },
    {
        cat: 'Front-End',
        link: 'https://usframe.com',
        tab: 'web',
        title: 'UsFrame',
        images: ['images/proj3.jpg', 'images/proj3.1.jpg', 'images/proj3.2.jpg'],
        desc: `Designed a browser-based video calling application with link-based room access, real-time peer communication, and shared media controls that allow participants to manage camera and microphone states collaboratively.`,
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js']
    },

    // ── VA & Social Media
    {
        cat: 'VA & Social Media',
        tab: 'va',
        title: 'Bits of Gab HQ',
        subtitle: 'Content Operations System for a Travel Brand',
        images: ['assets/works/bits-of-gab/dashboard.png'],
        desc: `A Notion workspace that runs a daily-posting travel brand: content calendar, trend tracking, brand kit, caption bank, and automated weekly Instagram/TikTok stats.`,
        sections: [
            {
                heading: 'Overview',
                text: 'Bits of Gab is my travel content brand on Instagram and TikTok, built around daily posting across 6+ countries.'
            },
            {
                heading: 'Problem',
                text: 'Posting daily while traveling and freelancing needed a system, not scattered notes and drafts.'
            },
            {
                heading: 'What I Built',
                figures: [
                    { src: 'assets/works/bits-of-gab/calendar.png',   caption: 'Content calendar with a backlog. Undated posts wait until a slot opens.' },
                    { src: 'assets/works/bits-of-gab/brand-kit.png',  caption: 'Brand Kit and Caption & Hook Bank for a consistent look and voice on every post.' },
                    { src: 'assets/works/bits-of-gab/trip-page.png',  caption: 'Trip pages with shot checklists for every planned post.' },
                    { src: 'assets/works/bits-of-gab/trends.png',     caption: 'Trends log, updated daily and slotted into the next 3 days of content.' }
                ]
            },
            {
                heading: 'Strategy',
                list: [
                    '5 content formats: Bits (short spot reels), Guides, Gab\'s Take, Stories, Fits',
                    'Recurring series: Strangers to Friends, Barkada Trips, Solo Travel, Freelance Dev Life, IELTS Journey',
                    'Posting time set to 7pm based on audience activity data (peak 6–9pm)'
                ]
            },
            {
                heading: 'Automation',
                list: [
                    'Daily trend scan of TikTok and Instagram that logs trends and schedules timely posts',
                    'Weekly analytics pull of Instagram and TikTok stats into each post, with a summary and next-week tip'
                ]
            }
        ],
        links: [
            { label: 'Instagram', url: '#' },
            { label: 'TikTok', url: '#' }
        ],
        tags: ['Notion', 'Content Strategy', 'Instagram & TikTok', 'Analytics', 'Automation']
    },

    // ── UI/UX Design
    //{
    //    cat: 'UI/UX Design',
    //    tab: 'automation',
    //    title: '🎨 UI/UX Projects Coming Soon',
    //    images: [],
    //    desc: "I'm currently preparing my UI/UX case studies. Check back soon for wireframes, prototypes, and design system work!",
    //    tags: ['Figma', 'Adobe XD', 'Framer', 'Prototyping']
    //},

    // ── Video Editing projects (full page gallery)
    //{
    //    cat: 'Video Editing',
    //    tab: 'video',
    //    title: 'Travel Reel',
    //    coverImage: 'images/video1-thumb.jpg',
    //    videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID',
    //    desc: 'Short travel reel edited for Instagram.',
    //    tags: ['CapCut', 'Adobe Premiere Pro'],
    //},

    // ── SAMPLE Video Editing projects — placeholder thumbnails + an open-license
    //    sample video. Replace videoUrl with your unlisted YouTube embed links.
    {
        cat: 'Video Editing',
        tab: 'video',
        title: 'Sample Travel Reel',
        coverImage: 'images/samples/video-1.svg',
        videoUrl: 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ',
        desc: 'Sample video entry. The video only loads when the play button is clicked, so the page stays fast.',
        tags: ['CapCut', 'Adobe Premiere Pro'],
    },
    {
        cat: 'Video Editing',
        tab: 'video',
        title: 'Sample Brand Promo',
        coverImage: 'images/samples/video-2.svg',
        videoUrl: 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ',
        desc: 'Second sample video entry to preview how multiple video cards look in the grid.',
        tags: ['CapCut'],
    },
];

// ─────────────────────────────────────────────
// Graphic Design — shown straight away as a masonry grid in the
// Works → Graphic Design tab. Click opens the design full size.
// SAMPLES: replace with your own designs, e.g.
//   { src: 'images/graphics/cafe-menu.jpg', title: 'Cafe Menu' },
const GRAPHICS = [
    { src: 'images/samples/graphic-1.svg', title: 'Sample Instagram Post' },
    { src: 'images/samples/graphic-4.svg', title: 'Sample Banner' },
    { src: 'images/samples/graphic-3.svg', title: 'Sample Story Cover' },
    { src: 'images/samples/graphic-2.svg', title: 'Sample Square Post' },
    { src: 'images/samples/graphic-5.svg', title: 'Sample A4 Poster' },
    { src: 'images/samples/graphic-6.svg', title: 'Sample Header' },
    { src: 'images/samples/graphic-7.svg', title: 'Sample Carousel Slide' },
    { src: 'images/samples/graphic-8.svg', title: 'Sample Menu Design' },
];

// ─────────────────────────────────────────────
const CERTS = [{
        name: 'Knowledge Sharing on Basic DNS Administration (2025)',
        issuer: 'Department of Science and Technology – Advanced Science and Technology Institute',
        img: 'images/cert11.jpg',
        pdf: 'files/cert11.pdf'
    },
    {
        name: 'API Management and Development Training (2025)',
        issuer: 'Department of Science and Technology – Advanced Science and Technology Institute',
        img: 'images/cert10.png',
        pdf: 'files/cert10.pdf'
    },
    {
        name: 'Django Application for Development with SQL and Databases (2025)',
        issuer: 'Coursera – IBM Developer Skills Network',
        img: 'images/cert9.png',
        pdf: 'files/cert9.pdf'
    },
    {
        name: 'Developing AI Applications with Python and Flask (2025)',
        issuer: 'Coursera – IBM Developer Skills Network',
        img: 'images/cert8.png',
        pdf: 'files/cert8.pdf'
    },
    {
        name: 'IPython for Data Science, AI & Development (2025)',
        issuer: 'Coursera – IBM Developer Skills Network',
        img: 'images/cert7.png',
        pdf: 'files/cert7.pdf'
    },
    {
        name: 'Developing Front-End Apps with React (2025)',
        issuer: 'Cognitive Class – IBM Developer Skills Network',
        img: 'images/cert6.png',
        pdf: 'files/cert6.pdf'
    },
    {
        name: 'Getting Started with Git and GitHub (2025)',
        issuer: 'Coursera – IBM Developer Skills Network',
        img: 'images/cert5.jpg',
        pdf: 'files/cert5.pdf'
    },
    {
        name: 'Introduction to HTML, CSS, & JavaScript (2025)',
        issuer: 'Coursera – IBM Developer Skills Network',
        img: 'images/cert4.jpg',
        pdf: 'files/cert4.pdf'
    },
    {
        name: 'Introduction to Cloud Computing (2025)',
        issuer: 'Coursera – IBM Developer Skills Network',
        img: 'images/cert3.jpg',
        pdf: 'files/cert3.pdf'
    },
    {
        name: 'Introduction to Software Engineering (2025)',
        issuer: 'Coursera – IBM Developer Skills Network',
        img: 'images/cert2.jpg',
        pdf: 'files/cert2.pdf'
    },
    {
        name: 'Prompt Engineering for Everyone (2025)',
        issuer: 'Cognitive Class – IBM Developer Skills Network',
        img: 'images/cert1.jpg',
        pdf: 'files/cert1.pdf'
    }
];

// ─────────────────────────────────────────────
const TECH_ROW1 = [{
        name: 'React',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
    },
    {
        name: 'Vue.js',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg'
    },
    {
        name: 'JavaScript',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
    },
    {
        name: 'TypeScript',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'
    },
    {
        name: 'HTML5',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'
    },
    {
        name: 'CSS3',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'
    },
    {
        name: 'Tailwind',
        img: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg'
    },
    {
        name: 'Bootstrap',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg'
    },
    {
        name: 'Sass',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg'
    },
];

const TECH_ROW2 = [{
        name: 'Figma',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'
    },
    {
        name: 'Adobe XD',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg'
    },
    { 
        name: 'Canva', 
        img: 'https://www.vectorlogo.zone/logos/canva/canva-icon.svg' 
    },
    {
        name: 'Framer',
        img: 'https://www.vectorlogo.zone/logos/framer/framer-icon.svg'
    },
    {
        name: 'WordPress',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg'
    },
    {
        name: 'Shopify',
        img: 'https://cdn.worldvectorlogo.com/logos/shopify.svg' 
    },
    {
        name: 'Node.js',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg'
    },
    {
        name: 'Python',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'
    },
    {
        name: 'Django',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg'
    },
    {
        name: 'C#',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg'
    },
    {
        name: 'ASP.NET',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg'
    },
];

const TECH_ROW3 = [{
        name: 'MySQL',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'
    },
    {
        name: 'Git',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
    },
    {
        name: 'GitHub',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'
    },
    {
        name: 'Vercel',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg'
    },
    {
        name: 'Netlify',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg'
    },
    {
        name: 'Google Cloud',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg'
    },
    {
        name: 'VS Code',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg'
    },
    {
        name: 'Jira',
        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg'
    },
];