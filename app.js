const profile = {
  bio: "Salom! Men Raximjon, 13 yoshdaman va 7-sinf o'quvchisiman. Gulistondagi IT LIVE akademiyasida dasturlashni chuqur o'rganyapman. Hozirda zamonaviy veb-saytlar va Python yordamida foydali Telegram botlar yaratish bilan shug'ullanaman.",
  skills: [
    { name: "HTML5 & CSS3", level: "90%" },
    { name: "JavaScript", level: "75%" },
    { name: "Python", level: "80%" },
    { name: "Telegram Bot (Aiogram)", level: "85%" }
  ],
  projects: [
    {
      name: "Telegram Kino & YouTube Bot",
      info: "Python va aiogram kutubxonasi yordamida yaratilgan, video yuklovchi hamda kino topishga yordam beruvchi tezkor bot.",
      tag: "Python • Bot"
    },
    {
      name: "Shaxsiy Portfolio Sahifa",
      info: "Men Raximjon — 7-sinf va IT LIVE akademiyasi o'quvchisi. Veb-dasturlash va botlar yaratishga qiziqaman, bo'sh vaqtimda esa futbol (Real Madrid muxlisiman) va kompyuter o'yinlari bilan shug'ullanaman.",
      tag: "Men haqimda"
    }
  ],
  footer: "2026 — Raximjon. Barcha huquqlar himoyalangan."
};

// Umumiy sahifa stili
document.body.style.margin = "0";
document.body.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
document.body.style.backgroundColor = "#070d19";
document.body.style.color = "#f8fafc";
document.body.style.lineHeight = "1.6";

// Header stili
const header = document.getElementById("top-header");
header.style.backgroundColor = "#0f172a";
header.style.borderBottom = "1px solid #1e293b";
header.style.padding = "18px 20px";
header.style.position = "sticky";
header.style.top = "0";

const headerInner = document.getElementById("header-inner");
headerInner.style.maxWidth = "960px";
headerInner.style.margin = "0 auto";
headerInner.style.display = "flex";
headerInner.style.justifyContent = "space-between";
headerInner.style.alignItems = "center";
headerInner.style.flexWrap = "wrap";
headerInner.style.gap = "12px";

const brandTitle = document.getElementById("brand-title");
brandTitle.style.margin = "0";
brandTitle.style.fontSize = "24px";
brandTitle.style.color = "#3b82f6";

const navLinks = document.querySelectorAll("#main-nav a");
navLinks.forEach(function (link) {
  link.style.color = "#cbd5e1";
  link.style.textDecoration = "none";
  link.style.marginLeft = "18px";
  link.style.fontWeight = "500";
  link.addEventListener("mouseenter", function () {
    link.style.color = "#60a5fa";
  });
  link.addEventListener("mouseleave", function () {
    link.style.color = "#cbd5e1";
  });
});

// Main konteyner va bo'limlar stili
const mainContent = document.getElementById("main-content");
mainContent.style.maxWidth = "960px";
mainContent.style.margin = "0 auto";
mainContent.style.padding = "30px 20px";

const sections = document.querySelectorAll("main section");
sections.forEach(function (sec) {
  sec.style.backgroundColor = "#0f172a";
  sec.style.border = "1px solid #1e293b";
  sec.style.borderRadius = "14px";
  sec.style.padding = "24px";
  sec.style.marginBottom = "24px";
  sec.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.35)";

  const heading = sec.querySelector("h2");
  if (heading) {
    heading.style.marginTop = "0";
    heading.style.marginBottom = "14px";
    heading.style.color = "#60a5fa";
    heading.style.fontSize = "22px";
  }
});

// Bio matni
const bioText = document.getElementById("bio-text");
bioText.textContent = profile.bio;
bioText.style.color = "#cbd5e1";
bioText.style.fontSize = "16px";
bioText.style.margin = "0";

// Ko'nikmalar kartochkalari
const skillsList = document.getElementById("skills-list");
skillsList.style.listStyle = "none";
skillsList.style.padding = "0";
skillsList.style.margin = "0";
skillsList.style.display = "grid";
skillsList.style.gridTemplateColumns = "repeat(auto-fit, minmax(180px, 1fr))";
skillsList.style.gap = "14px";

profile.skills.forEach(function (item) {
  const li = document.createElement("li");
  li.style.backgroundColor = "#1e293b";
  li.style.padding = "16px";
  li.style.borderRadius = "10px";
  li.style.border = "1px solid #334155";
  li.style.transition = "transform 0.2s, border-color 0.2s";

  const title = document.createElement("div");
  title.textContent = item.name;
  title.style.fontWeight = "700";
  title.style.fontSize = "16px";
  title.style.color = "#ffffff";

  const level = document.createElement("div");
  level.textContent = item.level;
  level.style.color = "#3b82f6";
  level.style.fontSize = "14px";
  level.style.marginTop = "4px";
  level.style.fontWeight = "600";

  li.addEventListener("mouseenter", function () {
    li.style.transform = "translateY(-3px)";
    li.style.borderColor = "#3b82f6";
  });
  li.addEventListener("mouseleave", function () {
    li.style.transform = "translateY(0)";
    li.style.borderColor = "#334155";
  });

  li.appendChild(title);
  li.appendChild(level);
  skillsList.appendChild(li);
});

// Loyihalar kartochkalari
const projectsList = document.getElementById("projects-list");
projectsList.style.display = "grid";
projectsList.style.gridTemplateColumns = "repeat(auto-fit, minmax(260px, 1fr))";
projectsList.style.gap = "16px";

profile.projects.forEach(function (project) {
  const card = document.createElement("div");
  card.style.backgroundColor = "#1e293b";
  card.style.border = "1px solid #334155";
  card.style.borderRadius = "12px";
  card.style.padding = "18px";
  card.style.transition = "transform 0.2s, border-color 0.2s";

  const badge = document.createElement("span");
  badge.textContent = project.tag;
  badge.style.display = "inline-block";
  badge.style.backgroundColor = "rgba(59, 130, 246, 0.15)";
  badge.style.color = "#60a5fa";
  badge.style.padding = "4px 10px";
  badge.style.borderRadius = "999px";
  badge.style.fontSize = "12px";
  badge.style.fontWeight = "600";

  const title = document.createElement("h3");
  title.textContent = project.name;
  title.style.margin = "12px 0 8px 0";
  title.style.fontSize = "18px";
  title.style.color = "#ffffff";

  const desc = document.createElement("p");
  desc.textContent = project.info;
  desc.style.margin = "0";
  desc.style.color = "#cbd5e1";
  desc.style.fontSize = "14px";

  card.addEventListener("mouseenter", function () {
    card.style.transform = "translateY(-3px)";
    card.style.borderColor = "#3b82f6";
  });
  card.addEventListener("mouseleave", function () {
    card.style.transform = "translateY(0)";
    card.style.borderColor = "#334155";
  });

  card.appendChild(badge);
  card.appendChild(title);
  card.appendChild(desc);
  projectsList.appendChild(card);
});

// Forma va inputlar stili
const contactForm = document.getElementById("contact-form");
contactForm.style.display = "flex";
contactForm.style.flexWrap = "wrap";
contactForm.style.gap = "12px";

const inputs = contactForm.querySelectorAll("input");
inputs.forEach(function (inp) {
  inp.style.flex = "1 1 200px";
  inp.style.padding = "12px 14px";
  inp.style.borderRadius = "8px";
  inp.style.border = "1px solid #334155";
  inp.style.backgroundColor = "#1e293b";
  inp.style.color = "#ffffff";
  inp.style.fontSize = "14px";
  inp.style.outline = "none";
});

const submitBtn = document.getElementById("submit-btn");
submitBtn.style.padding = "12px 22px";
submitBtn.style.borderRadius = "8px";
submitBtn.style.border = "none";
submitBtn.style.backgroundColor = "#2563eb";
submitBtn.style.color = "#ffffff";
submitBtn.style.fontWeight = "600";
submitBtn.style.cursor = "pointer";
submitBtn.style.transition = "background-color 0.2s";

submitBtn.addEventListener("mouseenter", function () {
  submitBtn.style.backgroundColor = "#1d4ed8";
});
submitBtn.addEventListener("mouseleave", function () {
  submitBtn.style.backgroundColor = "#2563eb";
});

const formResult = document.getElementById("form-result");
formResult.style.marginTop = "12px";
formResult.style.fontWeight = "600";
formResult.style.color = "#4ade80";

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("sender-name").value;
  formResult.textContent = "Rahmat, " + name + "! Xabaringiz qabul qilindi.";
  contactForm.reset();
});

// Footer stili
const footer = document.getElementById("site-footer");
footer.style.textAlign = "center";
footer.style.padding = "24px 16px";
footer.style.color = "#64748b";
footer.style.fontSize = "14px";
footer.style.borderTop = "1px solid #1e293b";

document.getElementById("footer-text").textContent = profile.footer;