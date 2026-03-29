/* ========================================
   SHIVANGI'S PORTFOLIO BENTO — SCRIPT
   ======================================== */

// ========================
// SECTION CONTENT DATA
// ========================
const SECTIONS = {
    about: {
        emoji: '🍜',
        title: 'About Me',
        content: `
            <p class="modal-intro">
                Hi, I'm <strong>Shivangi Tiwari</strong> — a <strong>Software Engineer & AI Enthusiast</strong> who thrives on building 
                products that real users depend on. I'm <strong>actively working with AI/LLM models</strong> — 
                from building autonomous security agents on the <strong>GitLab Duo platform</strong> to integrating 
                <strong>OpenAI & Gemini APIs</strong> into production applications.
            </p>
            <p class="modal-intro">
                Previously at <strong>Vimeo</strong> (NASDAQ-listed), I shipped features to millions — driving 
                <strong>35K+ monthly signups</strong> through Meta partnerships and building distributed microservices 
                handling <strong>60K+ requests/week</strong>. I've been <strong>invited to interview at top 
                product-based companies</strong> including Google, Amazon, and other leading tech firms — 
                a testament to the rigour of <strong>1,000+ DSA problems</strong> solved across platforms.
            </p>
            <div class="section-divider"></div>
            <p class="section-label">Education</p>
            <div class="info-card">
                <div class="info-card-header">
                    <div>
                        <h4>🎓 Institute of Engineering & Technology, Lucknow</h4>
                        <span class="subtitle">Bachelor of Technology — Information Technology</span>
                    </div>
                </div>
                <p><strong>CGPA: 8.60 / 10</strong></p>
            </div>
            <div class="section-divider"></div>
            <p class="section-label">Achievements</p>
            <div class="highlight-grid">
                <div class="highlight-box">
                    <div class="hl-icon">🎯</div>
                    <span class="hl-number">Invited</span>
                    <span class="hl-text">Google, Amazon & top PBC interview rounds</span>
                </div>
                <div class="highlight-box">
                    <div class="hl-icon">🏅</div>
                    <span class="hl-number">1,000+</span>
                    <span class="hl-text">DSA problems on LeetCode, CodeChef, SPOJ & more</span>
                </div>
                <div class="highlight-box">
                    <div class="hl-icon">🏆</div>
                    <span class="hl-number">Top 5%</span>
                    <span class="hl-text">CodeChef Code Ensemble</span>
                </div>
                <div class="highlight-box">
                    <div class="hl-icon">🌍</div>
                    <span class="hl-number">6,500+</span>
                    <span class="hl-text">participants — GitLab AI Hackathon 2026</span>
                </div>
                <div class="highlight-box">
                    <div class="hl-icon">📜</div>
                    <span class="hl-number">Certified</span>
                    <span class="hl-text">NPTEL OOP · Coursera Python (U. of Michigan)</span>
                </div>
                <div class="highlight-box">
                    <div class="hl-icon">✍️</div>
                    <span class="hl-number">Writer</span>
                    <span class="hl-text">Technical Writer for a digital publication</span>
                </div>
            </div>
        `
    },

    projects: {
        emoji: '🍙',
        title: 'My Work',
        content: `
            <div class="info-card" style="border-left: 4px solid #9b72b0;">
                <div class="featured-badge">⭐ Featured — GitLab + Anthropic AI Hackathon 2026</div>
                <div class="info-card-header">
                    <div>
                        <h4>MR Risk Predictor — AI Security Agent</h4>
                        <span class="subtitle">GitLab Duo Agent Platform · Python · YAML</span>
                    </div>
                    <span class="date-badge">Mar 2026</span>
                </div>
                <p>AI agent that scans GitLab merge requests for <strong>8+ vulnerability categories</strong> 
                   (SQL injection, XSS, hardcoded secrets, missing auth) and posts structured security 
                   reports with exact <code>file:line</code> fixes in ~30 seconds. Zero pipeline setup required.</p>
                <div class="metrics-row">
                    <div class="metric-item">
                        <span class="metric-value">6,500+</span>
                        <span class="metric-label">Hackathon Participants</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-value">8+</span>
                        <span class="metric-label">Vuln Types Detected</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-value">~30s</span>
                        <span class="metric-label">End-to-End</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-value">139</span>
                        <span class="metric-label">Commits Iterated</span>
                    </div>
                </div>
                <div class="tags-row">
                    <span class="tag">Python</span>
                    <span class="tag">YAML</span>
                    <span class="tag">GitLab Duo</span>
                    <span class="tag">AI Agents</span>
                    <span class="tag">Security</span>
                </div>
                <div class="link-row">
                    <a href="https://gitlab.com/gitlab-ai-hackathon/participants/35342421" target="_blank" class="link-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        GitLab
                    </a>
                    <a href="https://devpost.com/software/mr-risk-predictor" target="_blank" class="link-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        Devpost
                    </a>
                </div>
            </div>

            <div class="info-card" style="border-left: 4px solid #7ab8e8;">
                <div class="info-card-header">
                    <div>
                        <h4>🎂 AI-Powered Birthday Puzzle App</h4>
                        <span class="subtitle">HTML · CSS · JavaScript · LLM API · React.js</span>
                    </div>
                    <span class="date-badge">Jan 2026</span>
                </div>
                <p>Cute interactive birthday website with an <strong>AI-powered puzzle game</strong> — 
                   integrates <strong>OpenAI/Gemini API</strong> for dynamic hint generation, adaptive difficulty, 
                   and a multi-tier prompt system. Features smooth animations, confetti effects, and a 
                   delightful user experience. Open-sourced with <strong>6+ GitHub stars</strong>.</p>
                <div class="tags-row">
                    <span class="tag">JavaScript</span>
                    <span class="tag">React.js</span>
                    <span class="tag">TypeScript</span>
                    <span class="tag">Tailwind CSS</span>
                    <span class="tag">OpenAI</span>
                    <span class="tag">Gemini</span>
                    <span class="tag">Animations</span>
                </div>
                <div class="link-row">
                    <a href="https://github.com/shivangi-tiwari/birthday_wish" target="_blank" class="link-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        GitHub
                    </a>
                    <a href="https://remarkable-nasturtium-ec9aeb.netlify.app" target="_blank" class="link-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        Live Link
                    </a>
                </div>
            </div>

            <div class="info-card">
                <div class="info-card-header">
                    <div>
                        <h4>Anime Trivia Platform</h4>
                        <span class="subtitle">MongoDB · Express.js · React.js · Node.js</span>
                    </div>
                </div>
                <p>Full-stack MERN application with user auth, CRUD operations, media uploads, 
                   and <strong>RESTful API</strong> with scalable NoSQL data modelling.</p>
                <div class="tags-row">
                    <span class="tag">MongoDB</span>
                    <span class="tag">Express.js</span>
                    <span class="tag">React.js</span>
                    <span class="tag">Node.js</span>
                </div>
            </div>

            <div class="info-card">
                <div class="info-card-header">
                    <div>
                        <h4>Test Case Generator API</h4>
                        <span class="subtitle">Node.js · Express.js · REST API · JavaScript</span>
                    </div>
                </div>
                <p>REST API generating configurable test cases for competitive programming problems, 
                   architected for <strong>extensibility and third-party integration</strong>.</p>
                <div class="tags-row">
                    <span class="tag">Node.js</span>
                    <span class="tag">Express.js</span>
                    <span class="tag">REST API</span>
                    <span class="tag">JavaScript</span>
                </div>
                <div class="link-row">
                    <a href="https://github.com/shivangi-tiwari/TestCaseGenerator-PathForm" target="_blank" class="link-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        GitHub
                    </a>
                </div>
            </div>
        `
    },

    skills: {
        emoji: '🌿',
        title: 'Skills',
        content: `
            <p class="modal-intro">
                A curated spread of <strong>technologies and tools</strong> I've worked with across my projects and career.
            </p>
            <div class="skills-grid">
                <div class="skill-group">
                    <div class="skill-group-icon">⚡</div>
                    <h4>Languages</h4>
                    <div class="skill-items">
                        <span class="skill-tag">JavaScript (ES6+)</span>
                        <span class="skill-tag">TypeScript</span>
                        <span class="skill-tag">Python</span>
                        <span class="skill-tag">Java</span>
                        <span class="skill-tag">C++</span>
                        <span class="skill-tag">HTML5 / CSS3</span>
                    </div>
                </div>
                <div class="skill-group">
                    <div class="skill-group-icon">🎨</div>
                    <h4>Frontend</h4>
                    <div class="skill-items">
                        <span class="skill-tag">React.js</span>
                        <span class="skill-tag">Tailwind CSS</span>
                        <span class="skill-tag">Redux</span>
                        <span class="skill-tag">DOM Manipulation</span>
                        <span class="skill-tag">Responsive Design</span>
                    </div>
                </div>
                <div class="skill-group">
                    <div class="skill-group-icon">⚙️</div>
                    <h4>Backend</h4>
                    <div class="skill-items">
                        <span class="skill-tag">Node.js</span>
                        <span class="skill-tag">Express.js</span>
                        <span class="skill-tag">REST API Design</span>
                        <span class="skill-tag">Microservices</span>
                        <span class="skill-tag">Distributed Systems</span>
                    </div>
                </div>
                <div class="skill-group">
                    <div class="skill-group-icon">🗄️</div>
                    <h4>Databases</h4>
                    <div class="skill-items">
                        <span class="skill-tag">MongoDB (NoSQL)</span>
                        <span class="skill-tag">MySQL</span>
                        <span class="skill-tag">Mongoose ODM</span>
                    </div>
                </div>
                <div class="skill-group">
                    <div class="skill-group-icon">🤖</div>
                    <h4>AI & Agents</h4>
                    <div class="skill-items">
                        <span class="skill-tag">LLM APIs (OpenAI / Gemini)</span>
                        <span class="skill-tag">GitLab Duo Agent Platform</span>
                        <span class="skill-tag">Prompt Engineering</span>
                    </div>
                </div>
                <div class="skill-group">
                    <div class="skill-group-icon">🛠️</div>
                    <h4>Tools & CS Fundamentals</h4>
                    <div class="skill-items">
                        <span class="skill-tag">AWS (basics)</span>
                        <span class="skill-tag">Git / GitHub / GitLab</span>
                        <span class="skill-tag">Postman</span>
                        <span class="skill-tag">DSA</span>
                        <span class="skill-tag">OOP</span>
                        <span class="skill-tag">OS / DBMS / CN</span>
                    </div>
                </div>
            </div>
        `
    },

    experience: {
        emoji: '🥚',
        title: 'Experience',
        content: `
            <div class="info-card" style="border-left: 4px solid #6aa8e0;">
                <div class="info-card-header">
                    <div>
                        <h4>💼 Software Engineer</h4>
                        <span class="subtitle">Vimeo LLC · NASDAQ-listed video platform · New York</span>
                    </div>
                    <span class="date-badge">2021 – 2022</span>
                </div>
                <div class="metrics-row">
                    <div class="metric-item">
                        <span class="metric-value">35,000+</span>
                        <span class="metric-label">Monthly Signups Driven</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-value">60,000+</span>
                        <span class="metric-label">Requests/Week Processed</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-value">25,000+</span>
                        <span class="metric-label">Additional User Signups</span>
                    </div>
                </div>
                <ul>
                    <li>Built <strong>Facebook IFrame integration</strong> (React.js, TypeScript) with Meta Partnerships team — drove 35,000+ new signups/month</li>
                    <li>Developed distributed <strong>Exif Tagging microservice</strong> (Node.js) processing 60,000+ requests/week</li>
                    <li>Scaled cross-team integrations with Meta while maintaining production reliability for <strong>millions of Vimeo users</strong></li>
                    <li>Shipped production-grade features in Agile sprints contributing to <strong>25,000+ additional user signups</strong></li>
                </ul>
                <div class="tags-row">
                    <span class="tag">React.js</span>
                    <span class="tag">TypeScript</span>
                    <span class="tag">Node.js</span>
                    <span class="tag">Microservices</span>
                    <span class="tag">Meta API</span>
                </div>
            </div>

            <div class="info-card" style="border-left: 4px solid #9b72b0;">
                <div class="info-card-header">
                    <div>
                        <h4>🚀 Independent Software Developer & Freelance</h4>
                        <span class="subtitle">AI Projects · Open Source · UPSC Prep Alongside</span>
                    </div>
                    <span class="date-badge">2023 – Present</span>
                </div>
                <ul>
                    <li>Built <strong>MR Risk Predictor</strong> — AI security agent for GitLab MRs, competing in a <strong>6,500+ participant hackathon</strong></li>
                    <li>Developed and shipped <strong>AI birthday puzzle app</strong> with OpenAI/Gemini integration — <a href="https://remarkable-nasturtium-ec9aeb.netlify.app" target="_blank" style="color: var(--text-accent);">live on Netlify</a></li>
                    <li>Maintained <strong>technical edge</strong> while preparing for UPSC Civil Services — solved <strong>200+ DSA problems</strong>, achieved top 5% on CodeChef</li>
                    <li>Freelanced on web development projects, delivering <strong>production-ready solutions</strong> for clients</li>
                    <li>Contributed to open source — <strong>6+ GitHub stars</strong> on AI puzzle project</li>
                </ul>
                <div class="tags-row">
                    <span class="tag">AI Agents</span>
                    <span class="tag">LLM APIs</span>
                    <span class="tag">Freelance</span>
                    <span class="tag">Open Source</span>
                    <span class="tag">DSA</span>
                </div>
            </div>
        `
    },

    contact: {
        emoji: '🌸',
        title: 'Contact',
        content: `
            <p class="modal-intro">
                I'm actively looking for <strong>SDE-1 opportunities</strong> where I can contribute to 
                impactful products. Whether you have a role in mind, want to collaborate, or just want 
                to say konnichiwa — my inbox is always open! 🌸
            </p>
            <div class="contact-grid">
                <a href="mailto:workacc722@gmail.com" class="contact-card">
                    <span class="card-icon">📧</span>
                    <span class="card-label">Email</span>
                    <span class="card-value">workacc722@gmail.com</span>
                </a>
                <a href="tel:+919305287813" class="contact-card">
                    <span class="card-icon">📱</span>
                    <span class="card-label">Phone</span>
                    <span class="card-value">+91 93052 87813</span>
                </a>
                <a href="https://www.linkedin.com/in/shivangitiwari07/" target="_blank" class="contact-card">
                    <span class="card-icon">🔗</span>
                    <span class="card-label">LinkedIn</span>
                    <span class="card-value">Connect with me</span>
                </a>
                <a href="https://github.com/shivangi-tiwari" target="_blank" class="contact-card">
                    <span class="card-icon">🐙</span>
                    <span class="card-label">GitHub</span>
                    <span class="card-value">View my code</span>
                </a>
            </div>
            <div style="text-align: center; margin-top: 28px;">
                <a href="mailto:workacc722@gmail.com" class="modal-cta">Say Hello 👋</a>
            </div>
        `
    }
};


// ========================
// DOM REFERENCES
// ========================
const $lid = document.getElementById('bento-lid');
const $tray = document.getElementById('bento-tray');
const $closeBtn = document.getElementById('bento-close');
const $modalOverlay = document.getElementById('modal-overlay');
const $modalContainer = document.getElementById('modal-container');
const $modalEmoji = document.getElementById('modal-emoji');
const $modalTitle = document.getElementById('modal-title');
const $modalBody = document.getElementById('modal-body');
const $modalClose = document.getElementById('modal-close');
const $sakuraContainer = document.getElementById('sakura-container');

let bentoIsOpen = false;


// ========================
// SAKURA PETALS
// ========================
function createSakuraPetals(count = 20) {
    for (let i = 0; i < count; i++) {
        const petal = document.createElement('div');
        petal.classList.add('sakura-petal');
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (8 + Math.random() * 12) + 's';
        petal.style.animationDelay = (Math.random() * 15) + 's';
        petal.style.opacity = 0.2 + Math.random() * 0.5;
        $sakuraContainer.appendChild(petal);
    }
}


// ========================
// BENTO LID — OPEN / CLOSE
// ========================
function openBento() {
    if (bentoIsOpen) return;
    bentoIsOpen = true;
    $lid.classList.add('is-open');
    $tray.classList.add('is-visible');
    $closeBtn.classList.add('is-visible');
    setTimeout(() => {
        const compartments = document.querySelectorAll('.compartment');
        compartments.forEach(c => c.classList.add('is-revealed'));
    }, 100);
}

function closeBento() {
    if (!bentoIsOpen) return;
    bentoIsOpen = false;
    const compartments = document.querySelectorAll('.compartment');
    compartments.forEach(c => c.classList.remove('is-revealed'));
    $closeBtn.classList.remove('is-visible');
    setTimeout(() => {
        $tray.classList.remove('is-visible');
    }, 200);
    $lid.classList.remove('is-open');
}

$lid.addEventListener('click', openBento);
$closeBtn.addEventListener('click', closeBento);


// ========================
// COMPARTMENT → MODAL
// ========================
function openModal(sectionKey) {
    const section = SECTIONS[sectionKey];
    if (!section) return;
    $modalContainer.setAttribute('data-theme', sectionKey);
    $modalEmoji.textContent = section.emoji;
    $modalTitle.textContent = section.title;
    $modalBody.innerHTML = section.content;
    $modalOverlay.classList.add('is-active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    $modalOverlay.classList.remove('is-active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.compartment').forEach(comp => {
    comp.addEventListener('click', () => {
        const section = comp.getAttribute('data-section');
        openModal(section);
    });
});

$modalClose.addEventListener('click', closeModal);
$modalOverlay.addEventListener('click', (e) => {
    if (e.target === $modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if ($modalOverlay.classList.contains('is-active')) {
            closeModal();
        } else if (bentoIsOpen) {
            closeBento();
        }
    }
});


// ========================
// THEME TOGGLE
// ========================
const $themeToggle = document.getElementById('theme-toggle');

function setTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('bento-theme', theme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
}

$themeToggle.addEventListener('click', toggleTheme);


// ========================
// INITIALIZE
// ========================
document.addEventListener('DOMContentLoaded', () => {
    createSakuraPetals();

    // Restore saved theme, or use system preference
    const saved = localStorage.getItem('bento-theme');
    if (saved) {
        setTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
    }
});
