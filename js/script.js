/* =====================================================
   PART 1: YOUR DATA. Edit this section to personalise the site.
   Everything below PART 1 can be left alone.
   ===================================================== */

// Skills: level is 0-100. Delete any line you have not learned yet.
const skillGroups = [
  { title: "Programming Languages", items: [["C", 40], ["Python", 35], ["Java", 20], ["JavaScript", 30]] },
  { title: "Web Development", items: [["HTML", 55], ["CSS", 45], ["JavaScript (web)", 30]] },
  { title: "CS Fundamentals", items: [["Data Structures & Algorithms", 20], ["Object-Oriented Programming", 25], ["Database Management Systems", 20], ["Computer Networks", 15], ["Operating Systems", 15]] },
  { title: "Tools & Platforms", items: [["Git & GitHub", 30], ["VS Code", 60], ["MySQL", 20], ["Linux basics", 20]] }
];

// Achievements. SAMPLE PLACEHOLDERS ONLY: replace with real ones, delete the rest.
// category must be one of the names in achievementCategories.
const achievementCategories = ["Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"];
const achievements = [
  { title: "Sample: Strong semester result", desc: "Replace with your real result or academic recognition.", date: "Sem 1, 2026", category: "Academic", link: "" },
  { title: "Sample: Subject topper", desc: "Only keep this if it is true. Otherwise delete it.", date: "Year 1", category: "Academic", link: "" },
  { title: "Sample: Solved coding problems on HackerRank", desc: "Add how many problems and which track you completed.", date: "2026", category: "Programming", link: "https://www.hackerrank.com/" },
  { title: "Sample: Beginner programming challenge", desc: "Describe the challenge and what you learned.", date: "2026", category: "Programming", link: "" },
  { title: "Sample: Built a personal portfolio website", desc: "This site could be your first project achievement.", date: "2026", category: "Project", link: "" },
  { title: "Sample: JavaScript calculator", desc: "Describe the features you built.", date: "2026", category: "Project", link: "" },
  { title: "Sample: Attended a technical workshop", desc: "Add the workshop name, host and topic.", date: "2026", category: "Technical Event", link: "" },
  { title: "Sample: Hackathon participation", desc: "Add the event name and your role. Do not claim a rank you did not get.", date: "2026", category: "Technical Event", link: "" },
  { title: "Sample: Completed an online course", desc: "Add the platform, such as NPTEL, and the course name.", date: "2026", category: "Learning", link: "" },
  { title: "Sample: Learned a new language", desc: "Say which language and what you built with it.", date: "2026", category: "Learning", link: "" },
  { title: "Sample: Volunteered at a college tech event", desc: "Describe your responsibilities.", date: "2026", category: "Leadership", link: "" },
  { title: "Sample: Peer-learning session", desc: "Describe the topic you helped classmates with.", date: "2026", category: "Leadership", link: "" }
];

// Projects: icon is an emoji used as the preview. Replace with a screenshot later.
const projects = [
  { title: "Personal Portfolio Website", icon: "🌐", desc: "This portfolio, built from scratch.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/your-username/portfolio", demo: "#home" },
  { title: "Simple Calculator", icon: "🧮", desc: "Add, subtract, multiply and divide in the browser.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/your-username/calculator", demo: "#" },
  { title: "Student Record Management System", icon: "🎓", desc: "Add, search, update and delete student records.", tech: ["Python"], github: "https://github.com/your-username/student-records", demo: "#" },
  { title: "To-Do List Application", icon: "✅", desc: "Add and complete daily tasks.", tech: ["JavaScript"], github: "https://github.com/your-username/todo", demo: "#" },
  { title: "Library Management System", icon: "📚", desc: "Track books and members in a database.", tech: ["Python", "MySQL"], github: "https://github.com/your-username/library", demo: "#" },
  { title: "Number Guessing Game", icon: "🎯", desc: "Guess the secret number with hints.", tech: ["Python"], github: "https://github.com/your-username/guess-game", demo: "#" },
  { title: "Tic-Tac-Toe Game", icon: "❌", desc: "Two-player game with win detection.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/your-username/tictactoe", demo: "#" }
];

// Certificates: placeholders only.
const certificates = [
  { title: "Sample: Programming Certificate", org: "[Issuing organisation]", date: "[Month Year]" },
  { title: "Sample: Python Certification", org: "[Issuing organisation]", date: "[Month Year]" },
  { title: "Sample: Web Development Certificate", org: "[Issuing organisation]", date: "[Month Year]" },
  { title: "Sample: Database Certification", org: "[Issuing organisation]", date: "[Month Year]" },
  { title: "Sample: Technical Workshop Certificate", org: "[Host college / club]", date: "[Month Year]" },
  { title: "Sample: Online Course Completion", org: "[NPTEL / Coursera / etc.]", date: "[Month Year]" }
];

// Workshops and activities timeline (sample placeholders).
const activities = [
  { when: "[Date]", title: "Sample: College technical workshop", text: "Replace with a workshop you attended." },
  { when: "[Date]", title: "Sample: Technical seminar", text: "Add the topic and speaker." },
  { when: "[Date]", title: "Sample: Coding bootcamp or hackathon", text: "Add what you built or learned." },
  { when: "[Date]", title: "Sample: Department activity / tech fest", text: "Describe your participation." },
  { when: "[Date]", title: "Sample: Volunteering / peer learning", text: "Describe how you helped." }
];

// Education timeline.
const education = [
  { when: "2026 - 2029 (expected)", title: "Bachelor of Computer Applications (BCA), First Year", text: "[YOUR COLLEGE NAME], [YOUR UNIVERSITY]. Expected graduation: 2029." },
  { when: "[Year]", title: "[Previous qualification, e.g. Higher Secondary / Class 12]", text: "[School name, board, stream and result if you wish to share it]" }
];

// Words that the hero typing animation cycles through.
const typingWords = ["Aspiring Developer", "Curious Problem Solver", "Lifelong Learner"];

/* =====================================================
   PART 2: SITE LOGIC (no need to edit)
   ===================================================== */

// Small helper: shorter than document.querySelector
const $ = (selector) => document.querySelector(selector);

// Build a timeline list from an array of objects
function renderTimeline(listEl, items) {
  listEl.innerHTML = items.map(i =>
    `<li class="reveal"><span class="when">${i.when}</span><h3>${i.title}</h3><p>${i.text}</p></li>`).join("");
}

/* ---------- Skills (with remove buttons) ---------- */
function renderSkills() {
  const removed = JSON.parse(localStorage.getItem("removedSkills") || "[]");
  $("#skillsGrid").innerHTML = skillGroups.map(group => {
    const rows = group.items.filter(([name]) => !removed.includes(name)).map(([name, level]) =>
      `<div class="skill"><div class="skill-top"><span>${name}</span>
         <button data-skill="${name}" aria-label="Remove ${name}">&times;</button></div>
       <div class="bar"><i data-level="${level}"></i></div></div>`).join("");
    return rows ? `<div class="card skill-group reveal"><h3>${group.title}</h3>${rows}</div>` : "";
  }).join("");
  observeReveals();
}
$("#skillsGrid").addEventListener("click", (e) => {
  const name = e.target.dataset.skill;
  if (!name) return;
  const removed = JSON.parse(localStorage.getItem("removedSkills") || "[]");
  removed.push(name);
  localStorage.setItem("removedSkills", JSON.stringify(removed));
  renderSkills();
});
$("#resetSkills").addEventListener("click", () => { localStorage.removeItem("removedSkills"); renderSkills(); });

/* ---------- Achievements (with category filter) ---------- */
function renderAchievements(filter = "All") {
  $("#achFilters").innerHTML = ["All", ...achievementCategories].map(c =>
    `<button class="${c === filter ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
  const list = achievements.filter(a => filter === "All" || a.category === filter);
  $("#achGrid").innerHTML = list.map(a => `
    <article class="card ach reveal">
      <div class="proof">Certificate / proof placeholder</div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
      <div class="meta"><span class="tag">${a.category}</span><span>${a.date}</span></div>
      ${a.link ? `<a href="${a.link}" target="_blank" rel="noopener">View link</a>` : `<span class="sample-note">No link added yet</span>`}
    </article>`).join("");
  observeReveals();
}
$("#achFilters").addEventListener("click", (e) => { if (e.target.dataset.cat) renderAchievements(e.target.dataset.cat); });

/* ---------- Projects (click a card to expand it) ---------- */
function renderProjects() {
  $("#projectsGrid").innerHTML = projects.map(p => `
    <article class="card project reveal" tabindex="0">
      <div class="preview" role="img" aria-label="Preview placeholder for ${p.title}">${p.icon}</div>
      <div class="body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <p class="more">Click again to collapse. Add what you learned, challenges you solved, and screenshots here.</p>
        <div class="chips">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="links">
          <a class="btn btn-outline" href="${p.github}" target="_blank" rel="noopener">GitHub</a>
          <a class="btn btn-primary" href="${p.demo}" ${p.demo.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>Live Demo</a>
        </div>
      </div>
    </article>`).join("");
  observeReveals();
}
$("#projectsGrid").addEventListener("click", (e) => {
  if (e.target.closest("a")) return;                 // let the buttons work normally
  const card = e.target.closest(".project");
  if (card) card.classList.toggle("open");
});

/* ---------- Certificates (with preview popup) ---------- */
function renderCerts() {
  $("#certGrid").innerHTML = certificates.map((c, i) => `
    <article class="card cert reveal">
      <h3>${c.title}</h3>
      <p class="org">${c.org}</p><p class="org">${c.date}</p>
      <button class="btn btn-outline" data-cert="${i}">View Certificate</button>
    </article>`).join("");
  observeReveals();
}
$("#certGrid").addEventListener("click", (e) => {
  const i = e.target.dataset.cert;
  if (i === undefined) return;
  $("#modalTitle").textContent = certificates[i].title;
  $("#modalText").textContent = `${certificates[i].org} - ${certificates[i].date}. Replace the placeholder with your certificate image.`;
  $("#modal").hidden = false;
  $("#modalClose").focus();
});
const closeModal = () => { $("#modal").hidden = true; };
$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      entry.target.querySelectorAll(".bar i").forEach(b => b.style.width = b.dataset.level + "%"); // fill skill bars
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
function observeReveals() {
  document.querySelectorAll(".reveal:not(.show)").forEach(el => revealObserver.observe(el));
}

/* ---------- Mobile menu ---------- */
const nav = document.querySelector(".navbar nav");
$("#hamburger").addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  $("#hamburger").setAttribute("aria-expanded", open);
});
$("#navLinks").addEventListener("click", () => nav.classList.remove("open")); // close after tapping a link

/* ---------- Active nav link + back-to-top ---------- */
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  // The Education timeline lives inside the Activities section, so no extra link is needed.
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("#toTop").classList.toggle("visible", window.scrollY > 500);
});
$("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Dark / light mode (remembered) ---------- */
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeToggle").textContent = theme === "light" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}
setTheme(localStorage.getItem("theme") || "dark");
$("#themeToggle").addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
});

/* ---------- Typing animation ---------- */
let wordIndex = 0, charIndex = 0, deleting = false;
function type() {
  const word = typingWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("#typing").textContent = word.slice(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1500; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typingWords.length; delay = 400; }
  setTimeout(type, delay);
}

/* ---------- Resume button: friendly message if resume.pdf is missing ---------- */
$("#resumeBtn").addEventListener("click", (e) => {
  fetch("resume.pdf", { method: "HEAD" }).catch(() => {
    alert("Add your resume as resume.pdf in the same folder as index.html.");
  });
});

/* ---------- Contact form validation (no server: nothing is sent) ---------- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["name", "email", "subject", "message"];
  let valid = true;
  fields.forEach(id => {
    const value = $("#" + id).value.trim();
    let msg = "";
    if (!value) msg = "Please fill in this field.";
    else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) msg = "Enter a valid email address.";
    else if (id === "message" && value.length < 10) msg = "Write at least 10 characters.";
    $("#" + id + "Err").textContent = msg;
    if (msg) valid = false;
  });
  $("#formStatus").textContent = valid
    ? "Looks good! This demo has no server, so nothing was sent. Email me directly using the address on this page."
    : "";
});

/* ---------- Start everything ---------- */
$("#year").textContent = new Date().getFullYear();
renderSkills();
renderAchievements();
renderProjects();
renderCerts();
renderTimeline($("#activityTimeline"), activities);
renderTimeline($("#eduTimeline"), education);
observeReveals();
type();
