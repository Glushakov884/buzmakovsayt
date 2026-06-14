const caseContainer = document.getElementById("caseContainer");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeImageItem(item, fallbackTitle) {
  if (typeof item === "string") {
    return { src: item, alt: "", caption: "" };
  }
  return {
    src: item.src,
    alt: item.alt || `Материалы кейса: ${fallbackTitle}`,
    caption: item.caption || ""
  };
}

function renderCaseImages(images, fallbackTitle, options = {}) {
  if (!images.length) return "";

  const sizeClass = options.compact ? " case-images--compact" : "";

  return `<div class="case-images case-images--stack${sizeClass}">
    ${images
      .map((item) => {
        const image = normalizeImageItem(item, fallbackTitle);
        const captionHtml = image.caption
          ? `<figcaption class="case-image-caption">${escapeHtml(image.caption)}</figcaption>`
          : "";
        return `
          <figure class="case-figure">
            <img
              src="${escapeHtml(image.src)}"
              alt="${escapeHtml(image.alt)}"
              class="case-image"
              loading="lazy"
            >
            ${captionHtml}
          </figure>
        `;
      })
      .join("")}
  </div>`;
}

function renderCaseProjects(projects) {
  return projects
    .map(
      (project, index) => `
      <section class="case-project" aria-labelledby="case-project-${index}">
        <header class="case-project-head">
          <p class="case-project-label">Проект ${index + 1}</p>
          <h2 class="case-project-title" id="case-project-${index}">${escapeHtml(project.title)}</h2>
          ${project.subtitle ? `<p class="case-project-subtitle">${escapeHtml(project.subtitle)}</p>` : ""}
        </header>
        ${project.intro ? `<p class="case-project-intro">${escapeHtml(project.intro)}</p>` : ""}
        ${renderCaseImages(project.images, project.title)}
        ${
          project.steps?.length
            ? `<h3 class="case-project-steps-title">Что сделали</h3>
               <ul class="case-project-steps">${project.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ul>`
            : ""
        }
      </section>
    `
    )
    .join("");
}

function renderCasePage() {
  if (!caseContainer || !window.CasesStore) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const cases = window.CasesStore.getCasesData();
  const current = cases.find((item) => item.slug === slug) || null;

  if (!current) {
    document.title = "Кейс не найден | buzmakova.visual";
    caseContainer.innerHTML = '<p class="empty">Кейс не найден.</p>';
    return;
  }

  document.title = `Кейс: ${current.title} | buzmakova.visual`;

  const hasProjects = Array.isArray(current.projects) && current.projects.length > 0;
  const projectsHtml = hasProjects ? renderCaseProjects(current.projects) : "";
  const compactImages = slug === "dizayn-praysov-chek-listov-reklamnyh-postov";
  const imagesHtml = !hasProjects
    ? renderCaseImages(current.images || [], current.title, { compact: compactImages })
    : "";

  const stepsHtml = (current.steps || [])
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");

  const globalStepsHtml =
    !hasProjects && stepsHtml
      ? `<h2>Что сделали</h2>
         <ul>${stepsHtml}</ul>`
      : "";

  caseContainer.innerHTML = `
    <h1>Кейс: ${escapeHtml(current.title)}</h1>
    <p><strong>Задача:</strong> ${escapeHtml(current.task)}</p>
    <p><strong>Описание:</strong> ${escapeHtml(current.description)}</p>
    ${hasProjects ? `<div class="case-projects">${projectsHtml}</div>` : imagesHtml}
    ${globalStepsHtml}
    <div class="case-actions">
      <a href="index.html#cases" class="btn btn-outline">Назад к кейсам</a>
      <a href="index.html#contact" class="btn btn-primary">Обсудить проект</a>
    </div>
  `;
}

function bootCasePage() {
  renderCasePage();
}

if (window.ApiStore?.initPromise) {
  window.ApiStore.initPromise.finally(bootCasePage);
} else {
  bootCasePage();
}
