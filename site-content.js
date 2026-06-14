function escapeSiteHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setText(selector, text) {
  const node = document.querySelector(selector);
  if (node && text !== undefined) node.textContent = text;
}

function setHtml(selector, html) {
  const node = document.querySelector(selector);
  if (node && html !== undefined) node.innerHTML = html;
}

function setAttr(selector, attr, value) {
  const node = document.querySelector(selector);
  if (!node || value === undefined) return;
  if (value) node.setAttribute(attr, value);
  else node.removeAttribute(attr);
}

function renderHeroCardServices(services) {
  const list = document.getElementById("heroCardServices");
  if (!list || !Array.isArray(services)) return;
  list.innerHTML = services
    .map(
      (item) => `
      <li class="hero-card-service">
        <strong>${escapeSiteHtml(item.title)}</strong>
        <p>${escapeSiteHtml(item.description)}</p>
      </li>
    `
    )
    .join("");
}

function renderAboutStats(stats) {
  const items = document.querySelectorAll("#aboutStats .about-stat");
  if (!items.length || !Array.isArray(stats)) return;
  items.forEach((node, index) => {
    const stat = stats[index];
    if (!stat) return;
    const strong = node.querySelector("strong");
    const span = node.querySelector("span");
    if (strong) strong.textContent = stat.value;
    if (span) span.textContent = stat.label;
  });
}

function renderAboutParagraphs(paragraphs) {
  const wrap = document.getElementById("aboutParagraphs");
  if (!wrap || !Array.isArray(paragraphs)) return;
  wrap.innerHTML = paragraphs.map((text) => `<p>${escapeSiteHtml(text)}</p>`).join("");
}

function renderCertificates(items) {
  const grid = document.getElementById("certificatesGrid");
  if (!grid || !Array.isArray(items)) return;
  grid.innerHTML = items
    .map(
      (item) => `
      <figure class="certificate-item reveal">
        <button type="button" class="certificate-open" data-certificate-src="${escapeSiteHtml(item.src)}" aria-label="${escapeSiteHtml(item.ariaLabel)}">
          <img src="${escapeSiteHtml(item.src)}" alt="${escapeSiteHtml(item.alt)}" width="960" height="680" loading="lazy">
        </button>
        <figcaption>${escapeSiteHtml(item.caption)}</figcaption>
      </figure>
    `
    )
    .join("");
}

function renderPortfolioItem(item) {
  const sizeClass = item.full
    ? ""
    : item.wide
      ? " portfolio-item--wide"
      : item.fit === "contain"
        ? " portfolio-item--fit-contain"
        : "";
  const imgWidth = item.full || item.wide || item.fit === "contain" ? 1080 : 640;
  const imgHeight = item.full || item.wide || item.fit === "contain" ? 608 : 800;
  return `
    <figure class="portfolio-item reveal${sizeClass}">
      <a href="#cases" class="portfolio-open" aria-label="Перейти к кейсам: ${escapeSiteHtml(item.caption)}">
        <img src="${escapeSiteHtml(item.src)}" alt="${escapeSiteHtml(item.alt)}" width="${imgWidth}" height="${imgHeight}" loading="lazy">
      </a>
      <figcaption>${escapeSiteHtml(item.caption)}</figcaption>
    </figure>
  `;
}

function renderPortfolioCarousel(items) {
  const slides = items
    .map(
      (item, index) => `
      <figure class="portfolio-carousel-slide" data-slide="${index}" role="group" aria-roledescription="slide" aria-label="${index + 1} из ${items.length}">
        <a href="#cases" class="portfolio-open" aria-label="Перейти к кейсам: ${escapeSiteHtml(item.caption)}">
          <img src="${escapeSiteHtml(item.src)}" alt="${escapeSiteHtml(item.alt)}" width="1080" height="608" loading="lazy">
        </a>
      </figure>
    `
    )
    .join("");
  const dots = items
    .map(
      (_, index) =>
        `<button type="button" class="portfolio-carousel-dot${index === 0 ? " is-active" : ""}" data-slide-to="${index}" aria-label="Показать работу ${index + 1}"${index === 0 ? ' aria-current="true"' : ""}></button>`
    )
    .join("");
  return `
    <div class="portfolio-carousel reveal" data-portfolio-carousel>
      <div class="portfolio-carousel-viewport">
        <div class="portfolio-carousel-track" data-carousel-track>
          ${slides}
        </div>
      </div>
      <div class="portfolio-carousel-controls">
        <button type="button" class="portfolio-carousel-btn portfolio-carousel-btn--prev" data-carousel-prev aria-label="Предыдущая работа">‹</button>
        <div class="portfolio-carousel-dots" role="tablist" aria-label="Примеры работ">${dots}</div>
        <button type="button" class="portfolio-carousel-btn portfolio-carousel-btn--next" data-carousel-next aria-label="Следующая работа">›</button>
      </div>
      <p class="portfolio-carousel-caption" data-carousel-caption>${escapeSiteHtml(items[0].caption)}</p>
      <p class="portfolio-carousel-counter" data-carousel-counter aria-live="polite">1 / ${items.length}</p>
    </div>
  `;
}

function initPortfolioCarousel(root, items) {
  if (!root || root.dataset.carouselReady === "true" || !items.length) return;

  const track = root.querySelector("[data-carousel-track]");
  const caption = root.querySelector("[data-carousel-caption]");
  const counter = root.querySelector("[data-carousel-counter]");
  const prevBtn = root.querySelector("[data-carousel-prev]");
  const nextBtn = root.querySelector("[data-carousel-next]");
  const dots = Array.from(root.querySelectorAll(".portfolio-carousel-dot"));
  let index = 0;
  let touchStartX = 0;

  function goTo(nextIndex) {
    index = (nextIndex + items.length) % items.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    if (caption) caption.textContent = items[index].caption;
    if (counter) counter.textContent = `${index + 1} / ${items.length}`;
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === index;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  prevBtn?.addEventListener("click", () => goTo(index - 1));
  nextBtn?.addEventListener("click", () => goTo(index + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => goTo(Number(dot.dataset.slideTo)));
  });

  root.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );

  root.addEventListener(
    "touchend",
    (event) => {
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) < 40) return;
      goTo(delta < 0 ? index + 1 : index - 1);
    },
    { passive: true }
  );

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }
  });

  root.dataset.carouselReady = "true";
  root.tabIndex = 0;
  goTo(0);
}

function renderPortfolio(items) {
  const grid = document.getElementById("portfolioShowcase");
  if (!grid || !Array.isArray(items)) return;

  const gridItems = items.filter((item) => !item.full);
  const carouselItems = items.filter((item) => item.full);
  const gridHtml = gridItems.map((item) => renderPortfolioItem(item)).join("");
  const carouselHtml = carouselItems.length ? renderPortfolioCarousel(carouselItems) : "";

  grid.innerHTML = gridHtml + carouselHtml;

  const carousel = grid.querySelector("[data-portfolio-carousel]");
  if (carousel) initPortfolioCarousel(carousel, carouselItems);
}

function renderContactBenefits(benefits) {
  const items = document.querySelectorAll("#contactBenefits .contact-benefit");
  if (!items.length || !Array.isArray(benefits)) return;
  items.forEach((node, index) => {
    const benefit = benefits[index];
    if (!benefit) return;
    const title = node.querySelector("h3");
    const text = node.querySelector("p");
    if (title) title.textContent = benefit.title;
    if (text) text.textContent = benefit.text;
  });
}

function renderContactOffers(offers) {
  const list = document.getElementById("contactOfferList");
  if (!list || !Array.isArray(offers)) return;
  list.innerHTML = offers
    .map(
      (item) =>
        `<li><strong>${escapeSiteHtml(item.strong)}</strong> — ${escapeSiteHtml(item.text)}</li>`
    )
    .join("");
}

function renderContactSteps(steps) {
  const list = document.getElementById("contactSteps");
  if (!list || !Array.isArray(steps)) return;
  list.innerHTML = steps
    .map(
      (item) => `
      <li>
        <span class="contact-step-label">${escapeSiteHtml(item.label)}</span>
        <strong>${escapeSiteHtml(item.title)}</strong>
        <p>${escapeSiteHtml(item.text)}</p>
      </li>
    `
    )
    .join("");
}

function renderContactChecklist(items) {
  const list = document.getElementById("contactChecklist");
  if (!list || !Array.isArray(items)) return;
  list.innerHTML = items.map((item) => `<li>${escapeSiteHtml(item)}</li>`).join("");
}

function renderContactHints(items) {
  const list = document.getElementById("contactHints");
  if (!list || !Array.isArray(items)) return;
  if (!items.length) {
    list.innerHTML = "";
    list.hidden = true;
    return;
  }
  list.hidden = false;
  list.innerHTML = items.map((item) => `<li>${escapeSiteHtml(item)}</li>`).join("");
}

function setOptionalText(selector, text) {
  const node = document.querySelector(selector);
  if (!node) return;
  const value = String(text ?? "").trim();
  if (value) {
    node.textContent = value;
    node.hidden = false;
  } else {
    node.textContent = "";
    node.hidden = true;
  }
}

function renderContactPanelStats(stats) {
  const items = document.querySelectorAll("#contactPanelStats .contact-stat");
  if (!items.length || !Array.isArray(stats)) return;
  items.forEach((node, index) => {
    const stat = stats[index];
    if (!stat) return;
    const strong = node.querySelector("strong");
    const span = node.querySelector("span");
    if (strong) strong.textContent = stat.value;
    if (span) span.textContent = stat.label;
  });
}

function applyHeroTitle(titleLines) {
  const heroTitle = document.getElementById("hero-title");
  if (!heroTitle || !Array.isArray(titleLines) || !titleLines.length) return;

  const html = titleLines.map((line) => escapeSiteHtml(line)).join("<br>");
  heroTitle.dataset.plainHtml = html;
  heroTitle.innerHTML = html;

  if (typeof window.initHeroTitleAnimation === "function") {
    requestAnimationFrame(() => {
      window.initHeroTitleAnimation();
    });
  }
}

function applySiteContent(content) {
  if (!content) return;

  document.title = content.meta.title;
  setAttr('meta[name="description"]', "content", content.meta.description);

  setText(".logo", content.branding.logo);
  setText("#footerBrand", content.branding.footerBrand);

  setText("#heroTag", content.hero.tag);
  applyHeroTitle(content.hero.titleLines);
  setText("#heroSubtitle", content.hero.subtitle);
  setText("#heroPrimaryBtn", content.hero.primaryBtn);
  setText("#heroSecondaryBtn", content.hero.secondaryBtn);

  setText("#heroCardTitle", content.heroCard.title);
  setText("#heroCardIntro", content.heroCard.intro);
  setText("#heroCardBtn", content.heroCard.button);
  renderHeroCardServices(content.heroCard.services);

  setText("#aboutTitle", content.about.title);
  renderAboutStats(content.about.stats);
  renderAboutParagraphs(content.about.paragraphs);
  setText("#aboutNote", content.about.note);

  const aboutPhoto = document.getElementById("aboutPhoto");
  if (aboutPhoto) {
    if (content.about.photo) {
      aboutPhoto.src = content.about.photo;
      aboutPhoto.hidden = false;
    } else {
      aboutPhoto.removeAttribute("src");
      aboutPhoto.hidden = true;
    }
    aboutPhoto.alt = content.about.photoAlt;
  }

  const instagramLink = document.getElementById("aboutInstagram");
  const telegramLink = document.getElementById("aboutTelegram");
  if (instagramLink) instagramLink.href = content.about.instagram;
  if (telegramLink) telegramLink.href = content.about.telegram;

  setText("#certificatesTitle", content.certificates.title);
  setText("#certificatesSubtitle", content.certificates.subtitle);
  renderCertificates(content.certificates.items);

  setText("#casesTitle", content.casesSection.title);
  setText("#casesSubtitle", content.casesSection.subtitle);

  setText("#portfolioTitle", content.portfolio.title);
  setText("#portfolioSubtitle", content.portfolio.subtitle);
  renderPortfolio(content.portfolio.items);

  setText("#contactTag", content.contact.tag);
  setText("#contactTitle", content.contact.title);
  setText("#contactLead", content.contact.lead);
  renderContactHints(content.contact.panel.checklist);

  const panel = content.contact.panel;
  setOptionalText("#contactPanelBadge", panel.badge);
  setOptionalText("#contactPanelTitle", panel.title);
  setText("#contactPanelText", panel.text);
  setOptionalText("#contactPanelNote", panel.note);

  const instagramBtn = document.getElementById("contactInstagram");
  const telegramBtn = document.getElementById("contactTelegram");
  if (instagramBtn) {
    instagramBtn.href = panel.instagramUrl;
    instagramBtn.textContent = panel.instagramBtn;
  }
  if (telegramBtn) {
    telegramBtn.href = panel.telegramUrl;
    telegramBtn.textContent = panel.telegramBtn;
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("sitecontent:applied", { detail: content }));
  }
}

function initSiteContent() {
  if (!window.SiteContentStore) return;
  applySiteContent(window.SiteContentStore.getSiteContent());
}

function bootSiteContent() {
  initSiteContent();
}

if (window.ApiStore?.initPromise) {
  window.ApiStore.initPromise.finally(bootSiteContent);
} else {
  bootSiteContent();
}

window.applySiteContent = applySiteContent;
