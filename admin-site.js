(function initAdminSiteEditor() {
  if (!window.SiteContentStore) return;

  const siteEditorRoot = document.getElementById("siteEditor");
  const siteEditorStatus = document.getElementById("siteEditorStatus");
  const saveSiteContentBtn = document.getElementById("saveSiteContentBtn");
  const resetSiteContentBtn = document.getElementById("resetSiteContentBtn");

  if (!siteEditorRoot) return;

  let draft = window.SiteContentStore.getSiteContent();

  function refreshDraftFromStore() {
    draft = window.SiteContentStore.getSiteContent();
    renderEditor();
  }

  function setSiteStatus(text, type) {
    if (!siteEditorStatus) return;
    siteEditorStatus.textContent = text;
    siteEditorStatus.classList.remove("success", "error");
    if (type) siteEditorStatus.classList.add(type);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function field(label, id, value, options = {}) {
    const type = options.type || "text";
    const rows = options.rows || 3;
    const hint = options.hint ? `<span class="field-hint">${escapeHtml(options.hint)}</span>` : "";
    if (type === "textarea") {
      return `
        <label class="editor-field">
          ${escapeHtml(label)}
          ${hint}
          <textarea id="${id}" rows="${rows}">${escapeHtml(value)}</textarea>
        </label>
      `;
    }
    return `
      <label class="editor-field">
        ${escapeHtml(label)}
        ${hint}
        <input type="${type}" id="${id}" value="${escapeHtml(value)}">
      </label>
    `;
  }

  function readValue(id) {
    const node = document.getElementById(id);
    return node ? node.value.trim() : "";
  }

  function readLines(id) {
    return readValue(id)
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }

  function renderServiceItems(services) {
    return services
      .map(
        (item, index) => `
        <div class="item-card" data-service-index="${index}">
          ${field("Название", `service-title-${index}`, item.title)}
          ${field("Описание", `service-desc-${index}`, item.description, { type: "textarea", rows: 2 })}
          <button type="button" class="btn btn-danger btn-small" data-remove-service="${index}">Удалить услугу</button>
        </div>
      `
      )
      .join("");
  }

  function renderStatItems(prefix, stats) {
    return stats
      .map(
        (item, index) => `
        <div class="item-card item-card--compact" data-stat-prefix="${prefix}" data-stat-index="${index}">
          ${field("Число / значение", `${prefix}-stat-value-${index}`, item.value)}
          ${field("Подпись", `${prefix}-stat-label-${index}`, item.label)}
        </div>
      `
      )
      .join("");
  }

  function renderCertificateItems(items) {
    return items
      .map(
        (item, index) => `
        <div class="item-card" data-certificate-index="${index}">
          ${field("Путь к изображению", `cert-src-${index}`, item.src)}
          ${field("Alt-текст", `cert-alt-${index}`, item.alt)}
          ${field("Подпись", `cert-caption-${index}`, item.caption)}
          ${field("Aria-label кнопки", `cert-aria-${index}`, item.ariaLabel)}
          <button type="button" class="btn btn-danger btn-small" data-remove-certificate="${index}">Удалить сертификат</button>
        </div>
      `
      )
      .join("");
  }

  function renderPortfolioItems(items) {
    return items
      .map(
        (item, index) => `
        <div class="item-card" data-portfolio-index="${index}">
          ${field("Путь к изображению", `portfolio-src-${index}`, item.src)}
          ${field("Alt-текст", `portfolio-alt-${index}`, item.alt)}
          ${field("Подпись", `portfolio-caption-${index}`, item.caption)}
          <label class="editor-field editor-field--inline">
            <input type="checkbox" id="portfolio-wide-${index}" ${item.wide ? "checked" : ""}>
            Широкая карточка
          </label>
          <button type="button" class="btn btn-danger btn-small" data-remove-portfolio="${index}">Удалить работу</button>
        </div>
      `
      )
      .join("");
  }

  function renderBenefitItems(benefits) {
    return benefits
      .map(
        (item, index) => `
        <div class="item-card item-card--compact" data-benefit-index="${index}">
          ${field("Заголовок", `benefit-title-${index}`, item.title)}
          ${field("Текст", `benefit-text-${index}`, item.text, { type: "textarea", rows: 2 })}
        </div>
      `
      )
      .join("");
  }

  function renderOfferItems(offers) {
    return offers
      .map(
        (item, index) => `
        <div class="item-card item-card--compact" data-offer-index="${index}">
          ${field("Акцент", `offer-strong-${index}`, item.strong)}
          ${field("Описание", `offer-text-${index}`, item.text)}
          <button type="button" class="btn btn-danger btn-small" data-remove-offer="${index}">Удалить пункт</button>
        </div>
      `
      )
      .join("");
  }

  function renderStepItems(steps) {
    return steps
      .map(
        (item, index) => `
        <div class="item-card" data-step-index="${index}">
          ${field("Метка", `step-label-${index}`, item.label)}
          ${field("Заголовок", `step-title-${index}`, item.title)}
          ${field("Текст", `step-text-${index}`, item.text, { type: "textarea", rows: 2 })}
        </div>
      `
      )
      .join("");
  }

  function renderEditor() {
    const c = draft;
    siteEditorRoot.innerHTML = `
      <div class="editor-section">
        <h2>SEO и бренд</h2>
        ${field("Title страницы", "site-meta-title", c.meta.title)}
        ${field("Meta description", "site-meta-description", c.meta.description, { type: "textarea", rows: 2 })}
        ${field("Логотип в шапке", "site-brand-logo", c.branding.logo)}
        ${field("Название в подвале", "site-brand-footer", c.branding.footerBrand)}
      </div>

      <div class="editor-section">
        <h2>Главный экран</h2>
        ${field("Тег", "site-hero-tag", c.hero.tag)}
        ${field("Заголовок (каждая строка с новой строки)", "site-hero-title", c.hero.titleLines.join("\n"), { type: "textarea", rows: 4 })}
        ${field("Подзаголовок", "site-hero-subtitle", c.hero.subtitle, { type: "textarea", rows: 3 })}
        ${field("Кнопка «Заявка»", "site-hero-primary", c.hero.primaryBtn)}
        ${field("Кнопка «Кейсы»", "site-hero-secondary", c.hero.secondaryBtn)}
      </div>

      <div class="editor-section">
        <h2>Карточка «Кому и для кого»</h2>
        ${field("Заголовок", "site-hero-card-title", c.heroCard.title)}
        ${field("Вступление", "site-hero-card-intro", c.heroCard.intro, { type: "textarea", rows: 2 })}
        <div class="item-list" id="serviceItems">${renderServiceItems(c.heroCard.services)}</div>
        <button type="button" class="btn" id="addServiceBtn">+ Добавить услугу</button>
        ${field("Текст кнопки", "site-hero-card-btn", c.heroCard.button)}
      </div>

      <div class="editor-section">
        <h2>О себе</h2>
        ${field("Заголовок секции", "site-about-title", c.about.title)}
        <h3 class="editor-subtitle">Цифры</h3>
        <div class="item-list">${renderStatItems("about", c.about.stats)}</div>
        ${field("Абзацы (каждый с новой строки через пустую строку)", "site-about-paragraphs", c.about.paragraphs.join("\n\n"), { type: "textarea", rows: 6 })}
        ${field("Примечание", "site-about-note", c.about.note, { type: "textarea", rows: 2 })}
        ${field("Фото (URL или загрузите ниже)", "site-about-photo", c.about.photo, { hint: "Оставьте пустым, чтобы скрыть фото" })}
        ${field("Alt фото", "site-about-photo-alt", c.about.photoAlt)}
        <label class="editor-field">
          Загрузить фото с компьютера
          <input type="file" id="site-about-photo-upload" accept="image/*">
        </label>
        ${field("Instagram", "site-about-instagram", c.about.instagram)}
        ${field("Telegram", "site-about-telegram", c.about.telegram)}
      </div>

      <div class="editor-section">
        <h2>Сертификаты</h2>
        ${field("Заголовок", "site-cert-title", c.certificates.title)}
        ${field("Подзаголовок", "site-cert-subtitle", c.certificates.subtitle, { type: "textarea", rows: 2 })}
        <div class="item-list" id="certificateItems">${renderCertificateItems(c.certificates.items)}</div>
        <button type="button" class="btn" id="addCertificateBtn">+ Добавить сертификат</button>
      </div>

      <div class="editor-section">
        <h2>Кейсы (заголовки секции)</h2>
        ${field("Заголовок", "site-cases-title", c.casesSection.title)}
        ${field("Подзаголовок", "site-cases-subtitle", c.casesSection.subtitle)}
        <p class="field-hint">Сами кейсы редактируются во вкладке «Кейсы».</p>
      </div>

      <div class="editor-section">
        <h2>Портfolio</h2>
        ${field("Заголовок", "site-portfolio-title", c.portfolio.title)}
        ${field("Подзаголовок", "site-portfolio-subtitle", c.portfolio.subtitle, { type: "textarea", rows: 2 })}
        <div class="item-list" id="portfolioItems">${renderPortfolioItems(c.portfolio.items)}</div>
        <button type="button" class="btn" id="addPortfolioBtn">+ Добавить работу</button>
      </div>

      <div class="editor-section">
        <h2>Контакты</h2>
        ${field("Тег", "site-contact-tag", c.contact.tag)}
        ${field("Заголовок", "site-contact-title", c.contact.title)}
        ${field("Вступление", "site-contact-lead", c.contact.lead, { type: "textarea", rows: 4 })}
        ${field("Темы (с новой строки)", "site-panel-checklist", c.contact.panel.checklist.join("\n"), { type: "textarea", rows: 3, hint: "Отображаются как метки слева" })}
        ${field("Бейдж карточки", "site-panel-badge", c.contact.panel.badge)}
        ${field("Заголовок карточки", "site-panel-title", c.contact.panel.title)}
        ${field("Текст карточки", "site-panel-text", c.contact.panel.text, { type: "textarea", rows: 3 })}
        ${field("Instagram URL", "site-panel-instagram-url", c.contact.panel.instagramUrl)}
        ${field("Telegram URL", "site-panel-telegram-url", c.contact.panel.telegramUrl)}
        ${field("Кнопка Instagram", "site-panel-instagram-btn", c.contact.panel.instagramBtn)}
        ${field("Кнопка Telegram", "site-panel-telegram-btn", c.contact.panel.telegramBtn)}
        ${field("Примечание", "site-panel-note", c.contact.panel.note, { type: "textarea", rows: 2 })}
      </div>
    `;

    bindEditorActions();
  }

  function collectFromForm() {
    const next = window.SiteContentStore.normalizeSiteContent({
      meta: {
        title: readValue("site-meta-title"),
        description: readValue("site-meta-description")
      },
      branding: {
        logo: readValue("site-brand-logo"),
        footerBrand: readValue("site-brand-footer")
      },
      hero: {
        tag: readValue("site-hero-tag"),
        titleLines: readLines("site-hero-title"),
        subtitle: readValue("site-hero-subtitle"),
        primaryBtn: readValue("site-hero-primary"),
        secondaryBtn: readValue("site-hero-secondary")
      },
      heroCard: {
        title: readValue("site-hero-card-title"),
        intro: readValue("site-hero-card-intro"),
        button: readValue("site-hero-card-btn"),
        services: draft.heroCard.services.map((_, index) => ({
          title: readValue(`service-title-${index}`),
          description: readValue(`service-desc-${index}`)
        }))
      },
      about: {
        title: readValue("site-about-title"),
        stats: draft.about.stats.map((_, index) => ({
          value: readValue(`about-stat-value-${index}`),
          label: readValue(`about-stat-label-${index}`)
        })),
        paragraphs: readValue("site-about-paragraphs")
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean),
        note: readValue("site-about-note"),
        photo: readValue("site-about-photo"),
        photoAlt: readValue("site-about-photo-alt"),
        instagram: readValue("site-about-instagram"),
        telegram: readValue("site-about-telegram")
      },
      certificates: {
        title: readValue("site-cert-title"),
        subtitle: readValue("site-cert-subtitle"),
        items: draft.certificates.items.map((_, index) => ({
          src: readValue(`cert-src-${index}`),
          alt: readValue(`cert-alt-${index}`),
          caption: readValue(`cert-caption-${index}`),
          ariaLabel: readValue(`cert-aria-${index}`)
        }))
      },
      casesSection: {
        title: readValue("site-cases-title"),
        subtitle: readValue("site-cases-subtitle")
      },
      portfolio: {
        title: readValue("site-portfolio-title"),
        subtitle: readValue("site-portfolio-subtitle"),
        items: draft.portfolio.items.map((_, index) => ({
          src: readValue(`portfolio-src-${index}`),
          alt: readValue(`portfolio-alt-${index}`),
          caption: readValue(`portfolio-caption-${index}`),
          wide: Boolean(document.getElementById(`portfolio-wide-${index}`)?.checked)
        }))
      },
      contact: {
        tag: readValue("site-contact-tag"),
        title: readValue("site-contact-title"),
        lead: readValue("site-contact-lead"),
        benefits: [],
        offersTitle: "",
        offers: [],
        steps: [],
        panel: {
          badge: readValue("site-panel-badge"),
          title: readValue("site-panel-title"),
          text: readValue("site-panel-text"),
          checklistTitle: "",
          checklist: readLines("site-panel-checklist"),
          stats: [],
          instagramUrl: readValue("site-panel-instagram-url"),
          telegramUrl: readValue("site-panel-telegram-url"),
          instagramBtn: readValue("site-panel-instagram-btn"),
          telegramBtn: readValue("site-panel-telegram-btn"),
          note: readValue("site-panel-note")
        }
      }
    });
    return next;
  }

  function syncDraftFromForm() {
    draft = collectFromForm();
  }

  function bindEditorActions() {
    document.getElementById("addServiceBtn")?.addEventListener("click", () => {
      syncDraftFromForm();
      draft.heroCard.services.push({ title: "Новая услуга", description: "" });
      renderEditor();
    });

    document.getElementById("addCertificateBtn")?.addEventListener("click", () => {
      syncDraftFromForm();
      draft.certificates.items.push({
        src: "",
        alt: "Сертификат",
        caption: "Новый сертификат",
        ariaLabel: "Открыть сертификат"
      });
      renderEditor();
    });

    document.getElementById("addPortfolioBtn")?.addEventListener("click", () => {
      syncDraftFromForm();
      draft.portfolio.items.push({
        src: "",
        alt: "Пример работы",
        caption: "Новая работа",
        wide: false
      });
      renderEditor();
    });

    siteEditorRoot.querySelectorAll("[data-remove-service]").forEach((button) => {
      button.addEventListener("click", () => {
        syncDraftFromForm();
        const index = Number(button.getAttribute("data-remove-service"));
        draft.heroCard.services.splice(index, 1);
        renderEditor();
      });
    });

    siteEditorRoot.querySelectorAll("[data-remove-certificate]").forEach((button) => {
      button.addEventListener("click", () => {
        syncDraftFromForm();
        const index = Number(button.getAttribute("data-remove-certificate"));
        draft.certificates.items.splice(index, 1);
        renderEditor();
      });
    });

    siteEditorRoot.querySelectorAll("[data-remove-portfolio]").forEach((button) => {
      button.addEventListener("click", () => {
        syncDraftFromForm();
        const index = Number(button.getAttribute("data-remove-portfolio"));
        draft.portfolio.items.splice(index, 1);
        renderEditor();
      });
    });

    document.getElementById("site-about-photo-upload")?.addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const input = document.getElementById("site-about-photo");
        if (input) input.value = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleSaveSiteContent() {
    syncDraftFromForm();
    window.SiteContentStore.saveSiteContent(draft);
    setSiteStatus("Контент сайта сохранён. Обновите главную страницу, чтобы увидеть изменения.", "success");
  }

  function handleResetSiteContent() {
    if (!window.confirm("Сбросить весь контент сайта к исходным значениям?")) return;
    draft = window.SiteContentStore.resetSiteContent();
    renderEditor();
    setSiteStatus("Контент сброшен к значениям по умолчанию.", "success");
  }

  if (saveSiteContentBtn) saveSiteContentBtn.addEventListener("click", handleSaveSiteContent);
  if (resetSiteContentBtn) resetSiteContentBtn.addEventListener("click", handleResetSiteContent);

  function bootSiteEditor() {
    refreshDraftFromStore();
  }

  if (window.ApiStore?.initPromise) {
    window.ApiStore.initPromise.finally(bootSiteEditor);
  } else {
    bootSiteEditor();
  }
})();
