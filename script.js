const data = {
  objectives: [
    ["SF", "Promote sustainable farming", "Encourage methods that protect soil, water, and long-term yield."],
    ["SO", "Improve soil fertility", "Support soil testing, composting, and balanced nutrient use."],
    ["WA", "Water conservation", "Promote drip irrigation, rainwater harvesting, and careful scheduling."],
    ["IN", "Increase farmer income", "Improve productivity, reduce waste, and connect farmers with markets."],
    ["OF", "Promote organic farming", "Introduce compost, bio inputs, and safer pest management."],
    ["CD", "Educate about crop diseases", "Help farmers identify symptoms early and respond safely."],
    ["IR", "Improve irrigation", "Explain efficient systems and available subsidies."],
    ["DG", "Digital farming awareness", "Introduce weather, market, advisory, and scheme portals."],
    ["GS", "Government schemes awareness", "Improve access to welfare, insurance, credit, and soil cards."]
  ],
  modern: [
    ["PF", "Precision Farming", "Use data, sensors, and field mapping to apply inputs only where needed."],
    ["OR", "Organic Farming", "Build soil health with compost, crop diversity, and natural inputs."],
    ["HY", "Hydroponics", "Grow plants in nutrient-rich water where soil or space is limited."],
    ["VF", "Vertical Farming", "Use stacked growing systems for high-value crops in small spaces."],
    ["DR", "Drone Technology", "Monitor crop stress, spray efficiently, and map field conditions."],
    ["AI", "AI in Agriculture", "Use prediction tools for disease risk, irrigation, and yield planning."],
    ["IO", "IoT Smart Farming", "Connect sensors for soil moisture, temperature, and pump control."],
    ["CR", "Crop Rotation", "Break pest cycles and improve soil nutrients with planned crop changes."],
    ["MU", "Mulching", "Reduce evaporation, weeds, and soil temperature stress."],
    ["GH", "Greenhouse Farming", "Protect crops and control growing conditions for better quality."]
  ],
  schemes: [
    ["PM-KISAN", "Direct income support for eligible farmer families.", "Financial assistance in installments.", "Eligible landholding farmer families.", "https://pmkisan.gov.in"],
    ["PM Fasal Bima Yojana", "Crop insurance against yield loss caused by natural risks.", "Risk coverage and claim support.", "Notified crop farmers in eligible areas.", "https://pmfby.gov.in"],
    ["PM Krishi Sinchayee Yojana", "Improves irrigation access and water-use efficiency.", "Micro irrigation and watershed benefits.", "Farmers and water user groups.", "https://pmksy.gov.in"],
    ["Soil Health Card Scheme", "Provides soil nutrient status and fertilizer recommendations.", "Balanced input use and soil improvement.", "Farmers submitting soil samples.", "https://soilhealth.dac.gov.in"],
    ["e-NAM", "Online national agriculture market platform.", "Better price discovery and wider market access.", "Farmers, traders, and FPOs.", "https://enam.gov.in"],
    ["Kisan Credit Card", "Credit support for crop cultivation and allied activities.", "Timely loans and flexible repayment.", "Farmers, tenant farmers, and SHGs.", "https://agriwelfare.gov.in"],
    ["National Horticulture Mission", "Supports fruits, vegetables, flowers, and post-harvest systems.", "Subsidies, training, and infrastructure support.", "Horticulture farmers and groups.", "https://nhb.gov.in"],
    ["National Food Security Mission", "Improves production of rice, wheat, pulses, and coarse cereals.", "Seed, technology, and extension support.", "Farmers in notified districts.", "https://nfsm.gov.in"]
  ],
  timeline: [
    ["Week 1", "Village Survey", "Collected baseline data on crops, irrigation, income sources, and scheme awareness."],
    ["Week 2", "Farmer Interaction", "Discussed local challenges including input cost, pest attacks, and water stress."],
    ["Week 3", "Agricultural Field Visit", "Observed crop practices and identified opportunities for soil and water improvement."],
    ["Week 4", "Government Scheme Awareness", "Explained PM-KISAN, crop insurance, soil cards, e-NAM, and credit support."],
    ["Week 5", "Organic Farming Campaign", "Demonstrated composting, vermicomposting, and bio fertilizer benefits."],
    ["Week 6", "Water Conservation Program", "Promoted drip irrigation, scheduling, rainwater harvesting, and farm ponds."],
    ["Week 7", "Crop Protection Awareness", "Shared IPM, seed treatment, safe spraying, and storage practices."],
    ["Week 8", "Project Presentation & Report Submission", "Compiled findings, dashboard insights, photos, and recommendations."]
  ],
  gallery: [
    ["Field Crop Observation", "Students observing crop growth and field conditions during the village agriculture awareness visit.", "all", "assets/gallery/field-awareness-01.jfif"],
    ["Tree Plantation Activity", "Team members planting and supporting a young tree as part of environmental awareness work.", "all", "assets/gallery/field-awareness-02.jfif"],
    ["Orchard Cleaning Drive", "Students clearing dry leaves and field waste to promote clean surroundings and better orchard care.", "all", "assets/gallery/field-awareness-03.jfif"],
    ["Awareness Banner Display", "Project team presenting the rural development and agriculture awareness banner during fieldwork.", "all", "assets/gallery/field-awareness-04.jfif"],
    ["Village Awareness Meeting", "Team members sharing project information with villagers and documenting the awareness activity.", "all", "assets/gallery/field-awareness-05.jfif"],
    ["Agriculture Awareness Poster", "Students displaying awareness material on sustainable agriculture practices in the project village.", "all", "assets/gallery/field-awareness-06.jfif"],
    ["Sustainable Farming Outreach", "Awareness poster presentation focused on improved farming practices and rural development.", "all", "assets/gallery/field-awareness-07.jfif"],
    ["Crop Protection Awareness", "Students presenting crop protection and agriculture awareness material during the community service project.", "all", "assets/gallery/field-awareness-08.jfif"],
    ["Field Visit Documentation", "A field activity photo documenting student participation in the agriculture awareness program.", "all", "assets/gallery/field-awareness-09.jfif"]
  ],
  team: [
    ["CHAKALI KALPANA", "24F21A0472", "Team Member", false],
    ["ZADDU MYTHRI", "24F21A04A4", "Team Leader", true],
    ["DERANGULA PAVAN KUMAR", "24F21A04B7", "Team Member", false],
    ["CIRICHATI NAGARAJU", "24F21A04A7", "Team Member", false],
    ["VANAMALA KOUSHIK KUMAR REDDY", "24F21A0475", "Team Member", false],
    ["Mr. M. Imthiyaz Basha", "Guide", "Faculty Guide", false],
    ["Mr. J. Shiva Kumar, M-Tech.", "Coordinator", "CSP Coordinator", false]
  ],
  faqs: [
    ["Why is agriculture awareness important?", "It helps farmers make informed decisions about soil, water, seeds, pest control, market access, and welfare schemes."],
    ["What are the benefits of sustainable farming?", "Sustainable farming protects natural resources, lowers input waste, improves resilience, and supports stable farm income."],
    ["Which government schemes are useful for farmers?", "PM-KISAN, PM Fasal Bima Yojana, PMKSY, Soil Health Card, e-NAM, Kisan Credit Card, and horticulture programs are widely useful."],
    ["How does organic farming help?", "Organic farming improves soil structure, encourages biodiversity, reduces chemical dependency, and can create premium market opportunities."],
    ["Why is water conservation necessary?", "Efficient water use protects groundwater, reduces irrigation cost, and improves crop survival during dry periods."],
    ["What is digital agriculture?", "Digital agriculture uses mobile apps, sensors, market portals, weather alerts, and data tools to improve farm planning."]
  ],
  quotes: [
    ["After the session, we understood why soil testing should come before fertilizer purchase.", "Small farmer, survey village"],
    ["Drip irrigation subsidy information was the most useful part for our horticulture crops.", "Women farmer group"],
    ["The students explained schemes in simple language and helped us note official websites.", "Village agriculture worker"]
  ]
};

const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

document.body.classList.add("loading");
window.addEventListener("load", () => {
  setTimeout(() => {
    qs("#loader").classList.add("hidden");
    document.body.classList.remove("loading");
  }, 450);
});

function createCards() {
  qs("#objectiveCards").innerHTML = data.objectives.map(([icon, title, text]) => card(icon, title, text)).join("");
  qs("#modernCards").innerHTML = data.modern.map(([icon, title, text]) => card(icon, title, text)).join("");
  qs("#schemeCards").innerHTML = data.schemes.map(([title, description, benefits, eligibility, url]) => `
    <article class="scheme-card reveal">
      <div class="card-icon">${title.slice(0, 2)}</div>
      <h3>${title}</h3>
      <p>${description}</p>
      <div class="meta">
        <span><strong>Benefits:</strong> ${benefits}</span>
        <span><strong>Eligibility:</strong> ${eligibility}</span>
      </div>
      <a target="_blank" rel="noopener" href="${url}">Official website</a>
    </article>
  `).join("");
  qs("#activityTimeline").innerHTML = data.timeline.map(([week, title, text]) => `
    <article class="timeline-item reveal">
      <span class="timeline-week">${week.replace("Week ", "")}</span>
      <h3>${week}: ${title}</h3>
      <p>${text}</p>
    </article>
  `).join("");
  qs("#teamGrid").innerHTML = data.team.map(([name, roll, role, leader]) => `
    <article class="team-card ${leader ? "leader" : ""} reveal">
      <div class="avatar">${name.split(" ").map(word => word[0]).join("").slice(0, 2)}</div>
      <h3>${name}</h3>
      <p><strong>${roll}</strong></p>
      <p>${role}</p>
    </article>
  `).join("");
  qs("#faqAccordion").innerHTML = data.faqs.map(([question, answer], index) => `
    <article class="accordion-item ${index === 0 ? "open" : ""}">
      <button type="button" aria-expanded="${index === 0}">${question}</button>
      <div class="accordion-panel"><p>${answer}</p></div>
    </article>
  `).join("");
}

function card(icon, title, text) {
  return `<article class="glass-card reveal"><div class="card-icon">${icon}</div><h3>${title}</h3><p>${text}</p></article>`;
}

function createGallery() {
  qs("#galleryGrid").innerHTML = data.gallery.map(([title, desc,, src], index) => `
    <button class="gallery-item" style="--ratio:${index % 3 === 0 ? "4 / 5" : "4 / 3"}" data-index="${index}">
      <img loading="lazy" src="${src}" alt="${title}: ${desc}">
      <span class="gallery-caption"><strong>${title}</strong><span>${desc}</span></span>
    </button>
  `).join("");
}

function setupNavigation() {
  const navToggle = qs("#navToggle");
  const navPanel = qs("#navPanel");
  navToggle.addEventListener("click", () => {
    const open = navPanel.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
  });
  qsa(".nav-links a").forEach(link => link.addEventListener("click", () => navPanel.classList.remove("open")));
}

function setupTheme() {
  const saved = localStorage.getItem("csp-theme");
  if (saved === "dark") document.documentElement.dataset.theme = "dark";
  updateThemeLabel();
  qs("#themeToggle").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "";
    localStorage.setItem("csp-theme", dark ? "dark" : "light");
    updateThemeLabel();
  });
}

function updateThemeLabel() {
  qs("#themeLabel").textContent = document.documentElement.dataset.theme === "dark" ? "Dark" : "Light";
}

function setupScrollEffects() {
  const progress = qs("#progressBar");
  const backToTop = qs("#backToTop");
  const heroBg = qs(".hero-bg");
  const sections = qsa("main section[id]");
  const navLinks = qsa(".nav-links a");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.16 });
  qsa(".reveal").forEach(el => observer.observe(el));

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const percent = max > 0 ? (scrollY / max) * 100 : 0;
    progress.style.width = `${percent}%`;
    backToTop.classList.toggle("show", scrollY > 520);
    if (heroBg) heroBg.style.setProperty("--parallax", `${scrollY * 0.12}px`);

    let active = "home";
    sections.forEach(section => {
      if (section.offsetTop - 120 <= scrollY) active = section.id;
    });
    navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${active}`));
  }, { passive: true });
  backToTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  qs("#floatingAction").addEventListener("click", () => qs("#contact").scrollIntoView({ behavior: "smooth" }));
}

function setupTyping() {
  const text = "Empowering Farmers Through Knowledge";
  const target = qs("#typingText");
  let index = 0;
  target.textContent = "";
  const timer = setInterval(() => {
    target.textContent += text[index] || "";
    index += 1;
    if (index > text.length) clearInterval(timer);
  }, 58);
}

function setupCounters() {
  const counters = qsa("[data-count]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = "true";
      const end = Number(entry.target.dataset.count);
      const suffix = entry.target.dataset.suffix || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(end / 42));
      const timer = setInterval(() => {
        current += step;
        entry.target.textContent = `${Math.min(current, end)}${suffix}`;
        if (current >= end) clearInterval(timer);
      }, 28);
    });
  }, { threshold: 0.5 });
  counters.forEach(counter => observer.observe(counter));
}

function setupGallery() {
  let activeIndex = 0;
  const lightbox = qs("#lightbox");
  const openLightbox = index => {
    activeIndex = index;
    const [title, desc,, src] = data.gallery[activeIndex];
    qs("#lightboxImage").src = src;
    qs("#lightboxImage").alt = `${title}: ${desc}`;
    qs("#lightboxTitle").textContent = title;
    qs("#lightboxDesc").textContent = desc;
    lightbox.classList.add("open");
  };
  qs("#galleryGrid").addEventListener("click", event => {
    const item = event.target.closest(".gallery-item");
    if (item) openLightbox(Number(item.dataset.index));
  });
  const close = () => lightbox.classList.remove("open");
  const move = direction => openLightbox((activeIndex + direction + data.gallery.length) % data.gallery.length);
  qs("#lightboxClose").addEventListener("click", close);
  qs("#lightboxPrev").addEventListener("click", () => move(-1));
  qs("#lightboxNext").addEventListener("click", () => move(1));
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
}

function setupAccordion() {
  qs("#faqAccordion").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const item = button.closest(".accordion-item");
    const open = item.classList.toggle("open");
    button.setAttribute("aria-expanded", open);
  });
}

function setupUtilities() {
  const dateTarget = qs("#currentDate");
  const updateDate = () => {
    dateTarget.textContent = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium"
    }).format(new Date());
  };
  updateDate();
  setInterval(updateDate, 1000);

  const visits = Number(localStorage.getItem("csp-visits") || 0) + 1;
  localStorage.setItem("csp-visits", visits);
  qs("#visitorCounter").textContent = visits;

  qs("#contactForm").addEventListener("submit", event => {
    event.preventDefault();
    qs("#formStatus").textContent = "Thank you. Your message has been recorded for the project team.";
    event.currentTarget.reset();
  });
}

function setupQuotes() {
  let index = 0;
  const render = () => {
    const [quote, person] = data.quotes[index];
    qs("#quoteCard").innerHTML = `<blockquote>"${quote}"</blockquote><p>${person}</p>`;
    index = (index + 1) % data.quotes.length;
  };
  render();
  setInterval(render, 4200);
}

function drawBarChart(canvas, labels, values) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text");
  ctx.font = "13px Inter";
  const max = Math.max(...values);
  const barWidth = (width - 90) / values.length;
  values.forEach((value, index) => {
    const barHeight = (height - 72) * (value / max);
    const x = 54 + index * barWidth;
    const y = height - 42 - barHeight;
    const gradient = ctx.createLinearGradient(0, y, 0, height);
    gradient.addColorStop(0, "#43A047");
    gradient.addColorStop(1, "#81C784");
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, barWidth - 18, barHeight);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text");
    ctx.fillText(`${value}%`, x + 4, y - 8);
    ctx.fillText(labels[index], x - 2, height - 14);
  });
}

function drawPieChart(canvas, labels, values) {
  const ctx = canvas.getContext("2d");
  const total = values.reduce((sum, value) => sum + value, 0);
  let start = -Math.PI / 2;
  const colors = ["#2E7D32", "#43A047", "#81C784", "#8D6E45"];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  values.forEach((value, index) => {
    const slice = (value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(145, 132);
    ctx.arc(145, 132, 92, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = colors[index];
    ctx.fill();
    start += slice;
  });
  ctx.font = "13px Inter";
  labels.forEach((label, index) => {
    ctx.fillStyle = colors[index];
    ctx.fillRect(285, 68 + index * 34, 14, 14);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text");
    ctx.fillText(`${label} (${values[index]}%)`, 308, 80 + index * 34);
  });
}

function setupCharts() {
  drawBarChart(qs("#soilChart"), ["Testing", "Compost", "Bio", "pH"], [42, 58, 64, 36]);
  drawBarChart(qs("#ageChart"), ["18-30", "31-45", "46-60", "60+"], [18, 38, 31, 13]);
  drawPieChart(qs("#occupationChart"), ["Small", "Marginal", "Labour", "Women"], [35, 30, 20, 15]);
  qs("#themeToggle").addEventListener("click", () => setTimeout(setupCharts, 60), { once: false });
}

createCards();
createGallery();
setupNavigation();
setupTheme();
setupScrollEffects();
setupTyping();
setupCounters();
setupGallery();
setupAccordion();
setupUtilities();
setupQuotes();
setupCharts();
