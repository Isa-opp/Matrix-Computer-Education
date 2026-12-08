/* =========================================================
   MATRIX COMPUTER EDUCATION — Site Script
   ========================================================= */

(function () {
    "use strict";

    /* -------------------- COURSE DATA -------------------- */
    const courses = {
        // ============ JOB ORIENTED ============
        "full-stack": {
            title: "Full Stack Development",
            tag: "Career Track",
            tagline: "End-to-end web app development with modern stacks — front to back to deploy.",
            image: "images/fullstack.png",
            desc: "Master HTML, CSS, JS, React, Node, Express & MongoDB with hands-on projects.",
            duration: "6 Months",
            fees: "₹49,999",
            topics: [
                "HTML5, CSS3, Bootstrap & Tailwind",
                "JavaScript ES6+ & DOM",
                "React.js with Hooks & Routing",
                "Node.js & Express APIs",
                "MongoDB & Mongoose",
                "Authentication & JWT",
                "Live Deployment (Vercel / Render)",
                "Capstone Project & Portfolio"
            ],
            careers: ["Full Stack Developer", "Frontend Engineer", "Backend Engineer", "MERN Developer", "Software Engineer"],
            category: "job"
        },
        "web-development": {
            title: "Web Development",
            tag: "Career Track",
            tagline: "Build responsive, modern websites from scratch with industry-grade tooling.",
            image: "images/web-development.png",
            desc: "Learn HTML, CSS, JavaScript & Bootstrap to build pixel-perfect websites.",
            duration: "4 Months",
            fees: "₹24,999",
            topics: ["HTML5 & Semantic Markup", "CSS3, Flexbox & Grid", "Bootstrap 5", "JavaScript Fundamentals", "Responsive Design", "Git & GitHub", "Hosting & Domains", "Real-world Projects"],
            careers: ["Web Developer", "Frontend Developer", "UI Developer", "Freelancer"],
            category: "job"
        },
        "digital-marketing": {
            title: "Digital Marketing",
            tag: "Career Track",
            tagline: "Become a certified digital marketer — SEO, ads, social & analytics.",
            image: "images/digital-marketing.png",
            desc: "SEO, Google Ads, Meta Ads, Email Marketing, Analytics & much more.",
            duration: "3 Months",
            fees: "₹19,999",
            topics: ["SEO On-page & Off-page", "Google Ads & PPC", "Facebook & Instagram Ads", "Email Marketing", "Content Marketing", "Google Analytics 4", "WordPress Basics", "Live Campaign Project"],
            careers: ["Digital Marketing Executive", "SEO Specialist", "PPC Manager", "Social Media Manager"],
            category: "job"
        },
        "mobile-app": {
            title: "Mobile App Development",
            tag: "Career Track",
            tagline: "Build native-quality Android & iOS apps with React Native.",
            image: "images/mobile-app.png",
            desc: "Cross-platform mobile apps using React Native, Firebase & Play Store deployment.",
            duration: "5 Months",
            fees: "₹39,999",
            topics: ["JavaScript & ES6", "React Native Core", "Navigation & State", "Firebase Auth & Firestore", "Push Notifications", "Play Store Deployment", "App Store Basics", "Real App Project"],
            careers: ["Mobile App Developer", "React Native Developer", "Cross-Platform Engineer", "App Freelancer"],
            category: "job"
        },
        "graphic-design": {
            title: "Graphics Design",
            tag: "Career Track",
            tagline: "Master Photoshop, Illustrator & CorelDraw — design like a pro.",
            image: "images/graphic-design.png",
            desc: "Logo design, branding, social creatives, posters & print-ready artwork.",
            duration: "3 Months",
            fees: "₹17,999",
            topics: ["Photoshop Mastery", "Illustrator Vector Design", "CorelDraw", "Logo & Branding", "Social Media Creatives", "Typography Principles", "Print Design (CMYK)", "Live Client Projects"],
            careers: ["Graphic Designer", "Brand Designer", "Visual Designer", "Freelance Designer"],
            category: "job"
        },
        "data-analytics": {
            title: "Data Analytics",
            tag: "Career Track",
            tagline: "Turn raw data into business insights with Excel, SQL, Power BI & Python.",
            image: "images/data-analytics.png",
            desc: "Become a job-ready data analyst with hands-on dashboards & real datasets.",
            duration: "5 Months",
            fees: "₹34,999",
            topics: ["Advanced Excel & Pivot", "SQL & Joins", "Power BI Dashboards", "Tableau Basics", "Python for Data", "Statistics Essentials", "Data Cleaning & ETL", "Capstone Analytics Project"],
            careers: ["Data Analyst", "Business Analyst", "BI Developer", "Reporting Analyst"],
            category: "job"
        },
        "mern-stack": {
            title: "MERN Stack Development",
            tag: "Career Track",
            tagline: "MongoDB, Express, React, Node — the modern JavaScript developer kit.",
            image: "images/mern-stack.png",
            desc: "End-to-end MERN stack with REST APIs, authentication & live deployment.",
            duration: "6 Months",
            fees: "₹54,999",
            topics: ["JavaScript & ES6+", "React.js Deep Dive", "Node.js & Express", "MongoDB & Mongoose", "JWT Authentication", "REST API Design", "Deployment (Render/Vercel)", "Real-world MERN Project"],
            careers: ["MERN Developer", "Full Stack Engineer", "JavaScript Developer", "Software Engineer"],
            category: "job"
        },
        "cloud-computing": {
            title: "Cloud Computing",
            tag: "Career Track",
            tagline: "Master AWS, Azure & GCP — the future of IT infrastructure.",
            image: "images/cloud-computing.png",
            desc: "Hands-on AWS EC2, S3, Lambda, Azure basics & DevOps fundamentals.",
            duration: "4 Months",
            fees: "₹29,999",
            topics: ["AWS EC2 & VPC", "AWS S3 & IAM", "Lambda & Serverless", "Azure Fundamentals", "Docker Basics", "CI/CD Pipelines", "Cloud Networking", "Cloud Security"],
            careers: ["Cloud Engineer", "AWS Associate", "DevOps Engineer", "Solutions Architect"],
            category: "job"
        },
        "cyber-security": {
            title: "Cyber Security",
            tag: "Career Track",
            tagline: "Defend networks & systems — ethical hacking, pen-testing & more.",
            image: "images/cyber-security.png",
            desc: "Learn ethical hacking, network security, penetration testing & forensics.",
            duration: "5 Months",
            fees: "₹39,999",
            topics: ["Networking Basics", "Linux Essentials", "Ethical Hacking", "Penetration Testing", "Web App Security (OWASP)", "Wireshark & Nmap", "Burp Suite", "Cyber Forensics Intro"],
            careers: ["Cyber Security Analyst", "Penetration Tester", "SOC Analyst", "Security Engineer"],
            category: "job"
        },
        "django": {
            title: "Django - Python Framework",
            tag: "Career Track",
            tagline: "Build powerful Python web apps with Django — fast & secure.",
            image: "images/django.png",
            desc: "Python + Django backend, ORM, REST framework & production deploy.",
            duration: "4 Months",
            fees: "₹26,999",
            topics: ["Python Refresher", "Django MVT", "Models & ORM", "Authentication", "Django REST Framework", "Templates & Forms", "PostgreSQL Integration", "Deployment to Cloud"],
            careers: ["Django Developer", "Python Backend Developer", "Full Stack Python Dev", "API Engineer"],
            category: "job"
        },
        "hardware-networking": {
            title: "Hardware & Networking",
            tag: "Career Track",
            tagline: "Assemble, repair & configure systems and networks like a pro.",
            image: "images/hardware-networking.png",
            desc: "PC assembling, troubleshooting, LAN/WAN setup, Cisco basics & more.",
            duration: "4 Months",
            fees: "₹22,999",
            topics: ["PC Assembling", "Hardware Troubleshooting", "Windows Server", "Networking Concepts", "TCP/IP & Subnetting", "Routers & Switches", "Cisco CCNA Intro", "Live Networking Lab"],
            careers: ["Network Engineer", "Hardware Engineer", "IT Support", "Desktop Engineer"],
            category: "job"
        },

        // ============ PROGRAMMING ============
        "python": {
            title: "Python Programming",
            tag: "Programming",
            tagline: "The most loved language — automate, analyze, build anything.",
            image: "images/python.png",
            desc: "From basics to OOP, file handling & libraries like Pandas/NumPy.",
            duration: "3 Months",
            fees: "₹14,999",
            topics: ["Variables, Data Types", "Loops & Conditionals", "Functions & Modules", "OOP in Python", "File I/O", "Exception Handling", "NumPy & Pandas Intro", "Mini Python Project"],
            careers: ["Python Developer", "Automation Engineer", "Data Analyst", "ML Engineer (path)"],
            category: "prog"
        },
        "java": {
            title: "Java Programming",
            tag: "Programming",
            tagline: "Enterprise-grade language powering banks, telecom & Android.",
            image: "images/java.png",
            desc: "Core Java, OOP, Collections, Multithreading & JDBC.",
            duration: "3 Months",
            fees: "₹15,999",
            topics: ["Java Syntax & JDK", "OOP Concepts", "Exception Handling", "Collections Framework", "Multithreading", "File I/O", "JDBC Database Connectivity", "Java Project"],
            careers: ["Java Developer", "Backend Engineer", "Android Developer (path)", "Software Engineer"],
            category: "prog"
        },
        "c": {
            title: "C Programming",
            tag: "Programming",
            tagline: "The foundation of every programmer — understand how computers think.",
            image: "images/c.png",
            desc: "Variables, control flow, pointers, structures & algorithms.",
            duration: "2 Months",
            fees: "₹8,999",
            topics: ["C Basics & Syntax", "Operators & Conditions", "Loops & Arrays", "Functions", "Pointers Deep Dive", "Structures & Unions", "File Handling", "Mini C Projects"],
            careers: ["Embedded Developer (path)", "System Programmer (path)", "C Developer"],
            category: "prog"
        },
        "cpp": {
            title: "C++ Programming",
            tag: "Programming",
            tagline: "Object-oriented power for systems, games & competitive coding.",
            image: "images/cpp.png",
            desc: "OOP in C++, STL, templates and real algorithmic problem solving.",
            duration: "2.5 Months",
            fees: "₹10,999",
            topics: ["C++ Syntax", "OOP — Classes & Objects", "Inheritance & Polymorphism", "STL Containers", "Templates", "File Handling", "Exception Handling", "C++ Project"],
            careers: ["C++ Developer", "Game Developer (path)", "Systems Engineer", "Competitive Coder"],
            category: "prog"
        },
        "html": {
            title: "HTML",
            tag: "Programming",
            tagline: "The skeleton of every webpage — start your web journey here.",
            image: "images/html.png",
            desc: "Semantic markup, forms, media, accessibility & SEO basics.",
            duration: "1 Month",
            fees: "₹4,999",
            topics: ["HTML5 Elements", "Semantic Tags", "Forms & Inputs", "Media — Audio/Video", "Tables", "Accessibility (a11y)", "SEO Best Practices", "Mini Web Page"],
            careers: ["Web Developer (foundation)", "Frontend Trainee", "Content Editor"],
            category: "prog"
        },
        "css": {
            title: "CSS",
            tag: "Programming",
            tagline: "Style your web — make pixel-perfect, responsive UIs.",
            image: "images/css.png",
            desc: "Selectors, Flexbox, Grid, animations, responsive design & beyond.",
            duration: "1 Month",
            fees: "₹4,999",
            topics: ["CSS Selectors & Specificity", "Box Model", "Flexbox", "CSS Grid", "Animations & Transitions", "Responsive Design", "Variables & Custom Props", "Modern Layout Project"],
            careers: ["Web Designer", "UI Developer (path)", "Frontend Trainee"],
            category: "prog"
        },
        "javascript": {
            title: "JavaScript",
            tag: "Programming",
            tagline: "The language of the web — make pages interactive & dynamic.",
            image: "images/javascript.png",
            desc: "Vanilla JS, ES6+, DOM, async/await, fetch & DOM events.",
            duration: "2 Months",
            fees: "₹11,999",
            topics: ["JS Basics & Types", "Functions & Scope", "DOM Manipulation", "Events", "ES6+ (let/const, arrow, spread)", "Async / Promises", "Fetch API", "Interactive Project"],
            careers: ["JS Developer", "Frontend Developer", "Web Developer", "React/Node (path)"],
            category: "prog"
        },
        "react": {
            title: "React.js",
            tag: "Programming",
            tagline: "Build blazing-fast SPAs with the world's most popular UI library.",
            image: "images/react.png",
            desc: "Components, hooks, routing, state management & real-world apps.",
            duration: "2.5 Months",
            fees: "₹16,999",
            topics: ["JSX & Components", "Props & State", "Hooks (useState, useEffect)", "React Router", "Forms & Validation", "Context API", "Fetch & APIs", "Final React Project"],
            careers: ["React Developer", "Frontend Engineer", "UI Engineer", "MERN Developer (path)"],
            category: "prog"
        },

        // ============ MODULAR ============
        "ms-office": {
            title: "MS Office",
            tag: "Modular",
            tagline: "Word, Excel, PowerPoint & Outlook — office essentials.",
            image: "images/ms-office.png",
            desc: "Complete MS Office suite — productivity made simple.",
            duration: "2 Months",
            fees: "₹6,999",
            topics: ["MS Word — Docs & Mail Merge", "MS Excel — Formulas & Charts", "MS PowerPoint — Presentations", "MS Outlook — Email & Calendar", "Shortcuts & Productivity", "Cloud (OneDrive)"],
            careers: ["Office Executive", "Data Entry Operator", "Admin Roles", "Back Office Executive"],
            category: "mod"
        },
        "tally": {
            title: "Tally",
            tag: "Modular",
            tagline: "Industry-standard accounting & GST software training.",
            image: "images/tally.png",
            desc: "Tally Prime, GST, inventory & payroll for business accounting.",
            duration: "2 Months",
            fees: "₹7,999",
            topics: ["Tally Prime Setup", "Ledgers & Vouchers", "GST in Tally", "Inventory Management", "Payroll", "Bank Reconciliation", "Financial Reports", "Practical Case Studies"],
            careers: ["Accountant", "Tally Operator", "GST Executive", "Junior Accountant"],
            category: "mod"
        },
        "advance-excel": {
            title: "Advanced Excel",
            tag: "Modular",
            tagline: "From VLOOKUP to dashboards — Excel like a power user.",
            image: "images/advance-excel.png",
            desc: "Advanced formulas, pivot tables, power query & interactive dashboards.",
            duration: "1.5 Months",
            fees: "₹8,999",
            topics: ["Advanced Formulas", "VLOOKUP / XLOOKUP / INDEX-MATCH", "Pivot Tables & Charts", "Power Query", "What-If Analysis", "Macros & VBA Intro", "Interactive Dashboards", "Real Datasets"],
            careers: ["MIS Executive", "Data Analyst (Excel)", "Operations Analyst", "Reporting Roles"],
            category: "mod"
        },
        "mscit": {
            title: "MSCIT",
            tag: "Modular",
            tagline: "Government-recognized computer literacy certification.",
            image: "images/msc-it.png",
            desc: "Maharashtra State Certificate in IT — the standard IT literacy program.",
            duration: "3 Months",
            fees: "₹5,499",
            topics: ["Computer Fundamentals", "Windows OS", "MS Office Basics", "Internet & Email", "Digital India Skills", "Online Forms & Govt Portals", "Cyber Awareness", "MSCIT Final Exam"],
            careers: ["Govt Job Eligibility", "Computer Operator", "Data Entry", "Office Assistant"],
            category: "mod"
        }
    };

    /* -------------------- GROUP IDS BY CATEGORY -------------------- */
    const jobIds = ["full-stack","web-development","digital-marketing","mobile-app","graphic-design","data-analytics","mern-stack","cloud-computing","cyber-security","django","hardware-networking"];
    const progIds = ["python","java","c","cpp","html","css","javascript","react"];
    const modIds = ["ms-office","tally","advance-excel","mscit"];

    /* -------------------- CARD TEMPLATE -------------------- */
    function buildCard(id, opts = {}) {
        const c = courses[id];
        const extraCls = opts.cls || "";
        return `
          <div class="col" data-aos="fade-up" data-aos-delay="${opts.delay || 0}">
            <div class="course-card ${extraCls}" data-course="${id}" role="button" tabindex="0" data-testid="course-card-${id}">
              <div class="cc-img-wrap">
                <img class="cc-img" src="${c.image}" alt="${c.title}" loading="lazy" />
              </div>
              <h3 class="cc-title">${c.title}</h3>
              <p class="cc-desc">${c.desc}</p>
              <button type="button" class="cc-btn" data-course="${id}" data-testid="view-brochure-btn-${id}">
                View Brochure <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        `;
    }

    /* -------------------- RENDER GRIDS -------------------- */
    function renderGrid(elId, ids, opts = {}) {
        const el = document.getElementById(elId);
        if (!el) return;
        el.innerHTML = ids.map((id, i) => buildCard(id, { ...opts, delay: (i % 4) * 80 })).join("");
    }

    renderGrid("jobOrientedGrid", jobIds);
    renderGrid("programmingGrid", progIds, { cls: "cc-prog" });
    renderGrid("modularGrid", modIds, { cls: "cc-modular" });

    /* -------------------- WHY US -------------------- */
    const whyData = [
        { num: "0", suffix: "%", title: "Interest", desc: "Flexible 0% interest EMI plans for every student.", icon: "fa-percent" },
        { num: "100", suffix: "%", title: "Job Guarantee", desc: "100% placement support with real interview prep.", icon: "fa-briefcase" },
        { num: null, title: "Good Environment", desc: "Modern AC labs, friendly faculty & focused learning.", icon: "fa-house-laptop" },
        { num: null, title: "High Return on Investment", desc: "High-paying skills, affordable fees, fast outcomes.", icon: "fa-chart-line" },
        { num: null, title: "Course Completion on Time", desc: "Strict timelines so you graduate on schedule.", icon: "fa-calendar-check" },
        { num: null, title: "Near Dahisar Station", desc: "Walking distance from Dahisar East station.", icon: "fa-location-dot" }
    ];

    const whyGrid = document.getElementById("whyGrid");
    if (whyGrid) {
        whyGrid.innerHTML = whyData.map((w, i) => `
            <div class="col" data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">
                <div class="why-card">
                    ${w.num !== null
                        ? `<div class="why-num" data-count="${w.num}">0<span>${w.suffix}</span></div>`
                        : `<div class="why-icon"><i class="fa-solid ${w.icon}"></i></div>`}
                    <h4 class="why-title">${w.title}</h4>
                    <p class="why-desc">${w.desc}</p>
                </div>
            </div>
        `).join("");
    }

    /* -------------------- AOS INIT -------------------- */
    if (window.AOS) {
        AOS.init({ once: true, duration: 800, easing: "ease-out-cubic", offset: 80 });
    }

    /* -------------------- NAVBAR SCROLL -------------------- */
    const nav = document.getElementById("mxNavbar");
    function onScroll() {
        if (!nav) return;
        if (window.scrollY > 30) nav.classList.add("scrolled");
        else nav.classList.remove("scrolled");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* -------------------- COUNTERS -------------------- */
    function animateCounter(el) {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.querySelector("span")?.outerHTML || "";
        const duration = 1400;
        const start = performance.now();
        function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const val = Math.floor(target * (1 - Math.pow(1 - p, 3)));
            el.innerHTML = `${val}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }
    const counterObs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                animateCounter(e.target);
                counterObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach((el) => counterObs.observe(el));

    /* -------------------- MODAL FLOW -------------------- */
    let currentCourseId = null;
    const enquiryModalEl = document.getElementById("enquiryModal");
    const brochureModalEl = document.getElementById("brochureModal");
    const enquiryModal = new bootstrap.Modal(enquiryModalEl);
    const brochureModal = new bootstrap.Modal(brochureModalEl);
    const successToast = new bootstrap.Toast(document.getElementById("successToast"));

    function openEnquiry(courseId) {
        currentCourseId = courseId;
        const c = courses[courseId];
        if (!c) return;
        document.getElementById("enqCourseName").textContent = c.title;
        // reset form state
        const form = document.getElementById("enquiryForm");
        form.classList.remove("was-validated");
        form.reset();
        enquiryModal.show();
    }

    function openBrochure(courseId) {
        const c = courses[courseId];
        if (!c) return;
        document.getElementById("brochureLabel").textContent = c.title;
        document.getElementById("brochureTag").textContent = c.tag;
        document.getElementById("brochureTagline").textContent = c.tagline;
        document.getElementById("brDuration").textContent = c.duration;
        document.getElementById("brFees").textContent = c.fees;
        document.getElementById("brTopics").innerHTML = c.topics.map((t) => `<li>${t}</li>`).join("");
        document.getElementById("brCareers").innerHTML = c.careers.map((t) => `<li>${t}</li>`).join("");
        const waMsg = encodeURIComponent(`Hi Matrix Computer Education, I'm interested in the ${c.title} course. Please share more details.`);
        document.getElementById("brochureWaBtn").href = `https://wa.me/917666358789?text=${waMsg}`;
        brochureModal.show();
    }

    // Card click delegation
    document.body.addEventListener("click", (e) => {
        const card = e.target.closest(".course-card");
        const btn = e.target.closest(".cc-btn");
        const id = (btn || card)?.dataset.course;
        if (id) {
            e.preventDefault();
            openEnquiry(id);
        }
    });

    // Keyboard accessibility
    document.body.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("course-card")) {
            e.preventDefault();
            const id = e.target.dataset.course;
            if (id) openEnquiry(id);
        }
    });

    /* -------------------- FORM SUBMIT -------------------- */
    const form = document.getElementById("enquiryForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            return;
        }
        const submitBtn = form.querySelector(".btn-submit");
        const originalText = submitBtn.querySelector(".btn-text").textContent;
        submitBtn.disabled = true;
        submitBtn.querySelector(".btn-text").textContent = "Submitting…";

        // simulate small delay for premium feel
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.querySelector(".btn-text").textContent = originalText;
            enquiryModal.hide();
            successToast.show();
            // open brochure after enquiry close transition
            setTimeout(() => openBrochure(currentCourseId), 380);
        }, 700);
    });

    /* -------------------- PDF BROCHURE DOWNLOAD -------------------- */
    document.getElementById("downloadBrochureBtn").addEventListener("click", () => {
        const c = courses[currentCourseId];
        if (!c || !window.jspdf) return;
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ unit: "pt", format: "a4" });

        const pageW = doc.internal.pageSize.getWidth();
        const pageH = doc.internal.pageSize.getHeight();
        const navy = [10, 31, 68];
        const orange = [255, 122, 24];

        // Header band
        doc.setFillColor(...navy);
        doc.rect(0, 0, pageW, 130, "F");
        doc.setFillColor(...orange);
        doc.rect(0, 130, pageW, 6, "F");

        // Brand mark
        doc.setFillColor(...orange);
        doc.roundedRect(40, 35, 56, 56, 12, 12, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(34);
        doc.setTextColor(255, 255, 255);
        doc.text("M", 56, 75);

        // Brand text
        doc.setFontSize(16);
        doc.text("MATRIX", 112, 62);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(220, 230, 255);
        doc.text("COMPUTER EDUCATION", 112, 80);

        // Course tag
        doc.setFontSize(9);
        doc.setTextColor(255, 168, 68);
        doc.text(c.tag.toUpperCase(), pageW - 40, 60, { align: "right" });

        // Title
        doc.setFont("helvetica", "bold");
        doc.setFontSize(28);
        doc.setTextColor(10, 31, 68);
        const titleY = 180;
        const titleLines = doc.splitTextToSize(c.title, pageW - 80);
        doc.text(titleLines, 40, titleY);

        // Tagline
        let y = titleY + titleLines.length * 30 + 6;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.setTextColor(90, 102, 128);
        const taglineLines = doc.splitTextToSize(c.tagline, pageW - 80);
        doc.text(taglineLines, 40, y);
        y += taglineLines.length * 14 + 20;

        // Info boxes
        const infoBoxes = [
            { label: "DURATION", value: c.duration },
            { label: "FEES", value: c.fees },
            { label: "CERTIFICATION", value: "Industry Cert." },
            { label: "PLACEMENT", value: "100% Support" }
        ];
        const boxW = (pageW - 80 - 30) / 4;
        infoBoxes.forEach((b, i) => {
            const x = 40 + i * (boxW + 10);
            doc.setFillColor(244, 247, 251);
            doc.roundedRect(x, y, boxW, 56, 8, 8, "F");
            doc.setFontSize(8);
            doc.setTextColor(255, 122, 24);
            doc.text(b.label, x + 12, y + 20);
            doc.setFontSize(12);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(10, 31, 68);
            doc.text(b.value, x + 12, y + 40);
            doc.setFont("helvetica", "normal");
        });
        y += 84;

        // Key topics
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(10, 31, 68);
        doc.text("KEY TOPICS", 40, y);
        doc.setDrawColor(...orange);
        doc.setLineWidth(2);
        doc.line(40, y + 5, 100, y + 5);
        y += 22;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(40, 50, 75);
        c.topics.forEach((t) => {
            if (y > pageH - 160) { doc.addPage(); y = 60; }
            doc.setFillColor(...orange);
            doc.circle(46, y - 3, 2.5, "F");
            doc.text(t, 56, y);
            y += 17;
        });

        // Career
        y += 12;
        if (y > pageH - 160) { doc.addPage(); y = 60; }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(10, 31, 68);
        doc.text("CAREER OPPORTUNITIES", 40, y);
        doc.setDrawColor(...orange);
        doc.line(40, y + 5, 175, y + 5);
        y += 22;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(40, 50, 75);
        c.careers.forEach((t) => {
            if (y > pageH - 160) { doc.addPage(); y = 60; }
            doc.setFillColor(...orange);
            doc.circle(46, y - 3, 2.5, "F");
            doc.text(t, 56, y);
            y += 17;
        });

        // Footer
        const footerY = pageH - 90;
        doc.setFillColor(...navy);
        doc.rect(0, footerY, pageW, 90, "F");
        doc.setFillColor(...orange);
        doc.rect(0, footerY, pageW, 3, "F");
        doc.setTextColor(255, 255, 255);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text("Matrix Computer Education", 40, footerY + 28);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(200, 210, 230);
        doc.text("Shop no. 11, Hari Shankar Joshi Rd, Maratha Colony, Dahisar East, Mumbai 400068", 40, footerY + 46);
        doc.text("Phone: +91 99879 49800   |   WhatsApp: +91 76663 58789", 40, footerY + 62);
        doc.setTextColor(255, 168, 68);
        doc.text("Learn. Grow. Succeed.", pageW - 40, footerY + 62, { align: "right" });

        const fileName = `Matrix-${c.title.replace(/[^a-z0-9]+/gi, "-")}-Brochure.pdf`;
        doc.save(fileName);
    });

    /* -------------------- YEAR -------------------- */
    document.getElementById("yr").textContent = new Date().getFullYear();

    /* -------------------- SMOOTH SCROLL FOR NAV LINKS -------------------- */
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
            const href = a.getAttribute("href");
            if (href.length > 1 && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const offset = 70;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: "smooth" });
                // collapse mobile menu
                const nb = document.getElementById("mxNav");
                if (nb && nb.classList.contains("show")) {
                    new bootstrap.Collapse(nb).hide();
                }
            }
        });
    });
})();
