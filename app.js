let data;
fetch("data/dghub-website-content.json?v=4")
  .then((r) => r.json())
  .then((json) => {
    data = json;
    render();
  });
const nav = document.querySelector("#main-nav"),
  footerLinks = document.querySelector("#footer-links");

function icon(name) {
  return ({
    mail: "✉",
    images: "▧",
    stethoscope: "✚",
    heart: "♡",
    network: "⌘",
    video: "◉",
    presentation: "▤",
    map: "⌖",
    hospital: "▥",
    users: "♧",
    help: "?",
    external: "↗",
    challenges: "⚠",
    opportunities: "＋",
    future: "◎",
  } [name] || "•");
}

function link(page, label, cls = "") {
  return `<a class="${cls}" href="#${page}">${label}</a>`;
}

function render() {
  const pages = data.pages;
  nav.innerHTML = data.navigation.map((n) => link(n.page, n.label)).join("");
  footerLinks.innerHTML = data.navigation
    .slice(1, 6)
    .map((n) => link(n.page, n.label))
    .join("");
  const page = location.hash.slice(1) || "home";
  updateSEO(page, pages[page] || pages.home);
  nav
    .querySelectorAll("a")
    .forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === `#${page}`),
    );
  document.querySelector("#app").innerHTML = pageHTML(
    page,
    pages[page] || pages.home,
  );
  if (page === "home") {
    document.querySelectorAll(".reach-card").forEach((card, index) => {
      const item = pages.home.reach[index];
      if (!item) return;
      card.querySelector(".value").textContent = item.value;
      card.querySelector("p").textContent = item.label;
      let description = card.querySelector(".reach-description");
      if (!description) {
        description = document.createElement("p");
        description.className = "reach-description";
        card.appendChild(description);
      }
      description.textContent = item.description || "";
    });
  }
  window.scrollTo(0, 0);
  document
    .querySelectorAll(".faq-q")
    .forEach(
      (q) => (q.onclick = () => q.parentElement.classList.toggle("open")),
    );
  nav.classList.remove("open");
}

function updateSEO(page, p) {
  const seo = p.seo || {};
  const title = seo.title || `${p.title || "Koshi Telemedicine"} | dgHub`;
  const description = seo.description || p.intro || "Explore dgHub's Koshi Telemedicine program in Koshi Province, Nepal.";
  const url = new URL(window.location.href);
  url.hash = page === "home" ? "" : page;
  document.title = title;
  const setMeta = (selector, attribute, content) => {
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, selector.includes("property") ? selector.match(/\[property=\"([^\"]+)/)[1] : selector.match(/\[name=\"([^\"]+)/)[1]);
      document.head.appendChild(element);
    }
    element.setAttribute("content", content);
  };
  setMeta('meta[name="description"]', "name", description);
  setMeta('meta[property="og:title"]', "property", title);
  setMeta('meta[property="og:description"]', "property", description);
  setMeta('meta[property="og:url"]', "property", url.href);
  const social = data.site.social || {};
  setMeta('meta[property="og:image"]', "property", new URL(social.ogImage || "assets/images/dghub-facebook-profile.png", window.location.href).href);
  setMeta('meta[property="og:image:alt"]', "property", social.ogImageAlt || "dgHub logo");
  setMeta('meta[property="og:image:type"]', "property", "image/png");
  setMeta('meta[property="og:image:width"]', "property", "1254");
  setMeta('meta[property="og:image:height"]', "property", "1254");
  setMeta('meta[name="twitter:title"]', "name", title);
  setMeta('meta[name="twitter:description"]', "name", description);
  setMeta('meta[name="twitter:image"]', "name", new URL(social.twitterImage || "assets/images/dghub-twitter-x-profile.png", window.location.href).href);
  const canonical = document.head.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = url.href;
}

function pageHTML(page, p) {
  if (page === "home") return home(p);
  if (page === "introduction") return about(p);
  if (page === "aboutUs") return aboutUs(p);
  if (page === "services") return generic(p, "services");
  if (page === "activities") return activities(p);
  if (page === "team") return team(p);
  if (page === "faq") return faq(p);
  if (page === "contact") return contact(p);
  return home(data.pages.home);
}

function future(p) {
  return `${pageTop(p)}<section class="section"><div class="container split"><div class="prose"><p>${p.intro}</p><p>${p.purpose}</p></div><div><p class="eyebrow">What happens next</p><ol class="checklist">${p.priorities.map((x) => `<li>${x}</li>`).join("")}</ol></div></div></section><section class="section" style="background:var(--sky)"><div class="container"><p class="eyebrow">A resource for the future</p><div class="cards">${p.uses.map((x) => `<article class="card"><div class="card-icon">${icon(x.icon)}</div><h3>${x.title}</h3><p>${x.description}</p></article>`).join("")}</div></div></section>`;
}

function pageTop(p) {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">dgHub programme</p><h1>${p.title}</h1>${p.intro ? `<p>${p.intro}</p>` : ""}</div></section>`;
}

function home(p) {
  return `<section class="hero"><div class="container hero-inner"><div><p class="eyebrow">${p.hero.label}</p><h1>${p.hero.title}</h1><p>${p.hero.description}</p></div><div class="hero-art" style="background-image:url('https://webinar.dghub.org/assets/images/bpkihs-spoke-telemedicine.webp');background-position:center 28%" aria-label="Spoke telemedicine consultation"><span style="position:absolute;left:13%;bottom:24%;width:54%;border-top:3px dotted var(--orange);transform:rotate(-14deg);transform-origin:left center"></span><span style="position:absolute;right:11%;top:18%;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:var(--orange);color:#fff;font-size:25px;box-shadow:0 8px 20px rgba(0,0,0,.18)" aria-hidden="true">▣</span></div></div></section><section class="reach section"><div class="container"><div class="reach-grid">${p.reach.map((x) => `<div class="reach-card"><div class="value">${x.value}</div><p>${x.label}</p></div>`).join("")}</div></div></section><section class="section" style="background:var(--sky)"><div class="container"><p class="eyebrow">The next conversation</p><h2>${p.challenges.title}</h2><blockquote style="width:100%;margin:44px 0 56px;padding:34px 8%;border-top:1px solid var(--teal);border-bottom:1px solid var(--teal);color:var(--ink);text-align:center;font:600 clamp(22px,3vw,36px)/1.25 Manrope;letter-spacing:-.04em"><span style="display:block;color:var(--orange);font:800 64px/.6 Georgia;margin-bottom:20px">“</span><span style="display:block;color:var(--teal);font-size:12px;letter-spacing:.16em;text-transform:uppercase;margin-bottom:16px">A changing conversation</span>${p.challenges.intro}</blockquote><div class="cards">${p.challenges.items.map((x) => `<article class="card" style="height:100%"><div class="card-icon" style="font-size:30px;background:var(--mint);width:54px;height:54px;border-radius:50%;display:grid;place-items:center">${icon(x.icon)}</div><h3>${x.title}</h3><p>${x.description}</p></article>`).join("")}</div></div></section>`;
}

function about(p) {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">${p.label || "Introduction"}</p><h1>${p.title}</h1><p>${p.shortDescription || p.description}</p></div></section><section class="section about-overview"><div class="container"><div class="about-intro"><p class="eyebrow">The program at a glance</p><p class="about-lead">${p.description}</p></div><div class="about-highlights">${p.highlights.map((x, index) => `<article class="about-highlight"><div class="about-highlight-number">0${index + 1}</div><div><h2>${x.title}</h2><p>${x.description}</p></div></article>`).join("")}</div></div></section><section class="section about-partners" style="background:var(--sky)"><div class="container"><p class="eyebrow">How it works</p><h2>From local care to specialist support</h2><div class="partner-list">${p.howItWorks.map((x, index) => `<div class="partner-list-item"><span aria-hidden="true">0${index + 1}</span><span><strong>${x.title}</strong><br>${x.description}</span></div>`).join("")}</div></div></section>`;
}

function aboutUs(p) {
  return `<section class="page-hero"><div class="container"><p class="eyebrow">${p.label}</p><h1>${p.title}</h1><p>${p.programIntro}</p></div></section><section class="section about-us-intro"><div class="container"><div class="about-us-copy"><p class="eyebrow">Our purpose</p><p>${p.programIntro}</p></div></div></section><section class="section about-us-partners" style="background:var(--sky)"><div class="container"><p class="eyebrow">${p.partnersSection.title}</p><h2>${p.partnersSection.title}</h2><p class="section-intro">${p.partnersSection.intro}</p><div class="about-us-partner-grid">${p.partnersSection.list.map((partner) => `<article class="about-us-partner">${partner.logo ? `<img src="${partner.logo}" alt="${partner.name} logo">` : `<div class="partner-mark" aria-hidden="true">＋</div>`}<div><h3>${partner.name}</h3><p>${partner.location}</p><strong>${partner.role}</strong></div></article>`).join("")}</div></div></section>`;
}

function generic(p) {
  return `${pageTop(p)}<section class="section"><div class="container"><div class="cards">${p.items.map((x) => `<article class="card"><div class="card-icon">${icon(x.icon)}</div><h3>${x.title}</h3><p>${x.description}</p></article>`).join("")}</div></div></section>`;
}

function activities(p) {
  return `${pageTop(p)}<section class="section"><div class="container activity-list">${p.items.map((x) => `<div class="activity"><div class="date"><b>${new Date(x.date).getDate()}</b>${new Date(x.date).toLocaleString("en", { month: "short" })}<br>${new Date(x.date).getFullYear()}</div><div><p class="eyebrow">${x.type}</p><h3>${x.title}</h3><p>${x.description}</p></div>${x.link ? `<a class="button" href="${x.link.url}" target="_blank">${x.link.label || "View activity"} ↗</a>` : ""}</div>`).join("")}</div></section>`;
}

function team(p) {
  return `${pageTop(p)}<section class="section"><div class="container"><div class="team-grid">${p.members.map((x) => `<article class="person"><img src="${x.imageUrl}" alt="${x.imageAlt}"><div class="person-info"><h3>${x.name}</h3><div class="role">${x.role}</div><p>${x.bio}</p></div></article>`).join("")}</div></div></section>`;
}

function faq(p) {
  return `${pageTop(p)}<section class="section"><div class="container faq-list">${p.items.map((x) => `<div class="faq-item"><button class="faq-q">${x.question}<span>+</span></button><div class="faq-a">${x.answer}</div></div>`).join("")}<a class="button" href="#contact" style="margin-top:34px">Contact the program team ↗</a></div></section>`;
}

function contact(p) {
  return `${pageTop(p)}<section class="section"><div class="container contact-grid"><div class="contact-card"><div class="contact-icon">⌖</div><h3>Visit the program</h3><p>${p.organization}</p><p>${p.address}</p><a href="mailto:${p.email}">${p.email}</a></div>${p.contacts.map((x) => `<div class="contact-card"><div class="contact-icon">${icon(x.icon)}</div><h3>${x.role}</h3><p>${x.name}</p><a href="${x.tel}">${x.phone}</a></div>`).join("")}</div></section>`;
}
const originalHome = home;
home = function(p) {
  const html = originalHome(p),
    start = html.indexOf('<section class="reach section">'),
    end = html.indexOf("</section>", start) + 10,
    reach = `<section class="reach section"><div class="container"><div class="reach-grid">${p.reach.map((x) => `<div class="reach-card"><div class="value">${x.value}</div><p>${x.label}</p><p class="reach-description">${x.description || ""}</p></div>`).join("")}</div></div></section>`;
  return html.slice(0, start) + reach + html.slice(end);
};
window.addEventListener("hashchange", () => data && render());
document.querySelector(".menu-toggle").onclick = () =>
  nav.classList.toggle("open");
