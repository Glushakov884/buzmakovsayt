const burgerBtn = document.getElementById("burgerBtn");
const menu = document.getElementById("menu");
const serviceInput = document.getElementById("serviceInput");
const servicesGrid = document.getElementById("servicesGrid");
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const yearNode = document.getElementById("year");
const faqQuestions = document.querySelectorAll(".faq-question");
const header = document.querySelector(".header");
const contactSection = document.getElementById("contact");
const inPageLinks = document.querySelectorAll('a[href^="#"]');
const casesGrid = document.getElementById("casesGrid");
const adminLoginTrigger = document.getElementById("adminLoginTrigger");
const adminModal = document.getElementById("adminModal");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminLoginInput = document.getElementById("adminLoginInput");
const adminPasswordInput = document.getElementById("adminPasswordInput");
const adminLoginStatus = document.getElementById("adminLoginStatus");
const adminModalClosers = document.querySelectorAll("[data-close-admin-modal]");

const ADMIN_LOGIN = "admin";
const ADMIN_PASSWORD = "12345";
const ADMIN_AUTH_KEY = "isAdminAuthenticated";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getElectricOutlineHtml() {
  return `
    <div class="eb-canvas-container" aria-hidden="true">
      <canvas class="eb-canvas"></canvas>
    </div>
  `;
}

function renderCasesGrid() {
  if (!casesGrid || !window.CasesStore) return;
  const cases = window.CasesStore.getCasesData();
  if (!cases.length) {
    casesGrid.innerHTML = '<p class="cases-empty">Скоро здесь появятся новые кейсы.</p>';
    return;
  }

  casesGrid.innerHTML = cases
    .map(
      (item) => `
      <div class="electric-border electric-border--case">
        ${getElectricOutlineHtml()}
        <article class="case card-spotlight reveal eb-content">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.shortDescription)}</p>
          <a href="case.html?slug=${encodeURIComponent(item.slug)}" class="btn btn-outline">Посмотреть кейс</a>
        </article>
      </div>
    `
    )
    .join("");

  initSpotlightCards(casesGrid);
}

function initSpotlightCards(root = document) {
  if (!root) return;

  const spotlightColor = "rgba(107, 140, 174, 0.28)";

  root.querySelectorAll(".card-spotlight").forEach((card) => {
    if (card.dataset.spotlightReady === "true") return;
    card.dataset.spotlightReady = "true";
    card.style.setProperty("--spotlight-color", spotlightColor);

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
    });
  });
}

function renderServicesGrid() {
  if (!servicesGrid || !window.CasesStore) return;
  const cases = window.CasesStore.getCasesData();
  if (!cases.length) {
    servicesGrid.innerHTML = '<p class="cases-empty">Скоро здесь появятся новые услуги.</p>';
    return;
  }

  servicesGrid.innerHTML = cases
    .map(
      (item) => `
      <article class="card reveal">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.shortDescription)}</p>
        <button class="card-btn" data-service="${escapeHtml(item.title)}">Выбрать</button>
      </article>
    `
    )
    .join("");
}

function bootCasesUi() {
  renderServicesGrid();
  renderCasesGrid();
}

function refreshDynamicUi() {
  bootCasesUi();
  initElectricBorders();
  observeRevealElements();
}

if (window.ApiStore?.initPromise) {
  window.ApiStore.initPromise.finally(refreshDynamicUi);
} else {
  refreshDynamicUi();
}

window.addEventListener("sitecontent:applied", refreshDynamicUi);

const electricBorderOptions = {
  color: "#40577d",
  speed: 0.2,
  chaos: 0.05,
  thickness: 2,
  borderRadius: 16,
  displacement: 22,
  borderOffset: 34,
};

const statBorderOptions = {
  color: "#40577d",
  speed: 0.2,
  chaos: 0.05,
  thickness: 2,
  borderRadius: 14,
  displacement: 14,
  borderOffset: 22,
};

const caseBorderOptions = {
  color: "#40577d",
  speed: 0.2,
  chaos: 0.04,
  thickness: 1.5,
  borderRadius: 18,
  displacement: 9,
  borderOffset: 22,
};

function initCaseElectricBorders(root = document) {
  if (typeof window.initElectricBorder !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  root.querySelectorAll(".electric-border--case:not([data-electric-ready])").forEach((element) => {
    element.dataset.electricReady = "true";
    window.initElectricBorder(element, caseBorderOptions);
  });
}

const contactBorderOptions = {
  color: "#40577d",
  speed: 0.2,
  chaos: 0.04,
  thickness: 1.5,
  borderRadius: 16,
  displacement: 9,
  borderOffset: 20,
};

function initContactElectricBorders(root = document) {
  if (typeof window.initElectricBorder !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  root.querySelectorAll("#contact .electric-border--contact:not([data-electric-ready])").forEach((element) => {
    element.dataset.electricReady = "true";
    window.initElectricBorder(element, contactBorderOptions);
  });
}

function initElectricBorders() {
  if (typeof window.initElectricBorder !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const heroBriefElectric = document.getElementById("heroBriefElectric");
  if (heroBriefElectric && !heroBriefElectric.dataset.electricReady) {
    heroBriefElectric.dataset.electricReady = "true";
    window.initElectricBorder(heroBriefElectric, electricBorderOptions);
  }

  document.querySelectorAll(".electric-border--stat:not([data-electric-ready])").forEach((element) => {
    element.dataset.electricReady = "true";
    window.initElectricBorder(element, statBorderOptions);
  });

  initCaseElectricBorders();
  initContactElectricBorders();
}

initElectricBorders();

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const revealSelector =
  ".electric-border, .hero-card, .card, .case, .faq-item, .cta-box, .about-grid > div, .about-social, .contact-cta, .contact-benefit, .contact-offers, .contact-panel, .contact-steps, .certificate-item, .form, .hero-content .tag, .hero-content .subtitle, .hero-content .hero-actions, .portfolio-item, .portfolio-carousel";

let revealObserver;

function observeRevealElements(root = document) {
  const revealElements = root.querySelectorAll(revealSelector);

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    if (element.dataset.revealObserved === "true") return;
    element.dataset.revealObserved = "true";

    if (!("IntersectionObserver" in window)) {
      element.classList.add("show");
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.16 }
      );
    }

    revealObserver.observe(element);
  });
}

observeRevealElements();

if (burgerBtn && menu) {
  function setMenuOpen(isOpen) {
    menu.classList.toggle("open", isOpen);
    burgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    burgerBtn.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
    document.body.classList.toggle("menu-open", isOpen);
  }

  burgerBtn.addEventListener("click", () => {
    setMenuOpen(!menu.classList.contains("open"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && menu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

function scrollWithOffset(targetElement) {
  if (!targetElement) return;
  const headerHeight = header ? header.offsetHeight : 0;
  const extraGap = 28;
  const targetTop =
    window.scrollY + targetElement.getBoundingClientRect().top - headerHeight - extraGap;
  window.scrollTo({ top: Math.max(targetTop, 0), behavior: "smooth" });
}

inPageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href")?.slice(1);
    if (!targetId) return;
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;
    event.preventDefault();
    scrollWithOffset(targetElement);
  });
});

if (servicesGrid) {
  servicesGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".card-btn");
    if (!button) return;
    const selectedService = button.getAttribute("data-service") || "";
    if (serviceInput) {
      serviceInput.value = selectedService;
      serviceInput.focus();
    }
    scrollWithOffset(contactSection);
  });
}

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const item = question.closest(".faq-item");
    if (!item) return;
    item.classList.toggle("open");
  });
});

function setFormStatus(text, type) {
  if (!formStatus) return;
  formStatus.textContent = text;
  formStatus.classList.remove("success", "error");
  if (type) formStatus.classList.add(type);
}

function setAdminStatus(text, type) {
  if (!adminLoginStatus) return;
  adminLoginStatus.textContent = text;
  adminLoginStatus.classList.remove("success", "error");
  if (type) adminLoginStatus.classList.add(type);
}

function openAdminModal() {
  if (!adminModal) return;
  adminModal.classList.add("open");
  adminModal.setAttribute("aria-hidden", "false");
  setAdminStatus("", "");
  if (adminLoginForm) adminLoginForm.reset();
  if (adminLoginInput) adminLoginInput.focus();
}

function closeAdminModal() {
  if (!adminModal) return;
  adminModal.classList.remove("open");
  adminModal.setAttribute("aria-hidden", "true");
}

if (adminLoginTrigger) {
  adminLoginTrigger.addEventListener("click", openAdminModal);
}

adminModalClosers.forEach((element) => {
  element.addEventListener("click", closeAdminModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!adminModal || !adminModal.classList.contains("open")) return;
  closeAdminModal();
});

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const login = String(adminLoginInput?.value || "").trim();
    const password = String(adminPasswordInput?.value || "").trim();

    if (login === ADMIN_LOGIN && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      window.location.href = "admin.html";
      return;
    }

    setAdminStatus("Неверный логин или пароль.", "error");
  });
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const replyChannel = String(data.get("reply_channel") || "").trim();

    if (name.length < 2) {
      setFormStatus("Введите имя (минимум 2 символа).", "error");
      return;
    }

    if (contact.length < 5) {
      setFormStatus("Укажите корректный телефон или email.", "error");
      return;
    }

    if (!replyChannel) {
      setFormStatus("Выберите канал связи: Instagram, Telegram или Email.", "error");
      return;
    }

    setFormStatus("Отправляю заявку...", "");

    setTimeout(() => {
      setFormStatus("Спасибо! Ваша заявка принята, скоро с вами свяжемся.", "success");
      form.reset();
    }, 700);
  });
}

const certificateModal = document.getElementById("certificateModal");
const certificateModalImage = document.getElementById("certificateModalImage");
const certificateClosers = document.querySelectorAll("[data-close-certificate-modal]");

function openCertificateModal(src, alt) {
  if (!certificateModal || !certificateModalImage || !src) return;
  certificateModalImage.src = src;
  certificateModalImage.alt = alt || "Сертификат";
  certificateModal.classList.add("open");
  certificateModal.setAttribute("aria-hidden", "false");
}

function closeCertificateModal() {
  if (!certificateModal || !certificateModalImage) return;
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");
  certificateModalImage.src = "";
}

const certificatesGrid = document.getElementById("certificatesGrid");
if (certificatesGrid && !certificatesGrid.dataset.certificatesReady) {
  certificatesGrid.dataset.certificatesReady = "true";
  certificatesGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".certificate-open");
    if (!button) return;
    const src = button.getAttribute("data-certificate-src") || "";
    const img = button.querySelector("img");
    openCertificateModal(src, img?.getAttribute("alt") || "");
  });
}

certificateClosers.forEach((element) => {
  element.addEventListener("click", closeCertificateModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (certificateModal?.classList.contains("open")) closeCertificateModal();
});

