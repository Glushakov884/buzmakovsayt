const ADMIN_AUTH_KEY = "isAdminAuthenticated";
if (sessionStorage.getItem(ADMIN_AUTH_KEY) !== "true") {
  window.location.replace("index.html");
}

const caseListNode = document.getElementById("caseList");
const caseForm = document.getElementById("caseForm");
const caseTitleNode = document.getElementById("caseTitle");
const caseShortDescriptionNode = document.getElementById("caseShortDescription");
const caseTaskNode = document.getElementById("caseTask");
const caseDescriptionNode = document.getElementById("caseDescription");
const caseStepsNode = document.getElementById("caseSteps");
const caseImageUrlsNode = document.getElementById("caseImageUrls");
const caseImagesUploadNode = document.getElementById("caseImagesUpload");
const caseImagesGridNode = document.getElementById("caseImagesGrid");
const adminStatusNode = document.getElementById("adminStatus");
const createCaseBtn = document.getElementById("createCaseBtn");
const resetCasesBtn = document.getElementById("resetCasesBtn");
const deleteCaseBtn = document.getElementById("deleteCaseBtn");
const resetFormBtn = document.getElementById("resetFormBtn");
const logoutBtn = document.getElementById("logoutBtn");
const aiMoodSelect = document.getElementById("aiMoodSelect");
const aiModeSelect = document.getElementById("aiModeSelect");
const saveAiSettingsBtn = document.getElementById("saveAiSettingsBtn");
const aiSettingsStatus = document.getElementById("aiSettingsStatus");

const AI_BOT_SETTINGS_STORAGE = "aiBotSettingsV1";
const DEFAULT_AI_BOT_SETTINGS = {
  mood: "friendly",
  mode: "balanced"
};

let cases = window.CasesStore ? window.CasesStore.getCasesData() : [];

function reloadCasesFromStore() {
  if (!window.CasesStore) return;
  cases = window.CasesStore.getCasesData();
  renderCaseList();
}

if (window.ApiStore?.initPromise) {
  window.ApiStore.initPromise.finally(() => {
    reloadCasesFromStore();
    if (selectedCaseId) {
      const current = cases.find((item) => item.id === selectedCaseId);
      if (current) fillForm(current);
    }
  });
}
let selectedCaseId = null;
let currentImages = [];

function getAiSettings() {
  try {
    const raw = localStorage.getItem(AI_BOT_SETTINGS_STORAGE);
    if (!raw) return { ...DEFAULT_AI_BOT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      mood: ["friendly", "expert", "premium"].includes(parsed.mood) ? parsed.mood : "friendly",
      mode: ["balanced", "sales", "support"].includes(parsed.mode) ? parsed.mode : "balanced"
    };
  } catch (error) {
    return { ...DEFAULT_AI_BOT_SETTINGS };
  }
}

function setAiSettingsStatus(text, type) {
  if (!aiSettingsStatus) return;
  aiSettingsStatus.textContent = text;
  aiSettingsStatus.classList.remove("success", "error");
  if (type) aiSettingsStatus.classList.add(type);
}

function fillAiSettings() {
  const settings = getAiSettings();
  if (aiMoodSelect) aiMoodSelect.value = settings.mood;
  if (aiModeSelect) aiModeSelect.value = settings.mode;
}

function saveAiSettings() {
  const mood = aiMoodSelect?.value || "friendly";
  const mode = aiModeSelect?.value || "balanced";
  localStorage.setItem(AI_BOT_SETTINGS_STORAGE, JSON.stringify({ mood, mode }));
  setAiSettingsStatus("Настройки ассистента сохранены.", "success");
}

function setStatus(text, type) {
  if (!adminStatusNode) return;
  adminStatusNode.textContent = text;
  adminStatusNode.classList.remove("success", "error");
  if (type) adminStatusNode.classList.add(type);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderCaseList() {
  if (!caseListNode) return;
  if (!cases.length) {
    caseListNode.innerHTML = "<p>Кейсов пока нет.</p>";
    return;
  }

  caseListNode.innerHTML = cases
    .map(
      (item) => `
      <button
        type="button"
        class="case-item ${selectedCaseId === item.id ? "active" : ""}"
        data-case-id="${escapeHtml(item.id)}"
      >
        ${escapeHtml(item.title)}
      </button>
    `
    )
    .join("");

  caseListNode.querySelectorAll(".case-item").forEach((button) => {
    button.addEventListener("click", () => {
      selectCase(button.getAttribute("data-case-id"));
    });
  });
}

function renderImages() {
  if (!caseImagesGridNode) return;
  if (!currentImages.length) {
    caseImagesGridNode.innerHTML = "<p>Фото не добавлены.</p>";
    return;
  }

  caseImagesGridNode.innerHTML = currentImages
    .map((item, index) => {
      const src = typeof item === "string" ? item : item?.src || "";
      return `
      <div class="image-card">
        <img src="${escapeHtml(src)}" alt="Фото кейса ${index + 1}">
        <button type="button" class="btn btn-danger" data-remove-image="${index}">Удалить</button>
      </div>
    `;
    })
    .join("");

  caseImagesGridNode.querySelectorAll("[data-remove-image]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.getAttribute("data-remove-image"));
      currentImages.splice(index, 1);
      renderImages();
    });
  });
}

function fillForm(caseItem) {
  caseTitleNode.value = caseItem?.title || "";
  caseShortDescriptionNode.value = caseItem?.shortDescription || "";
  caseTaskNode.value = caseItem?.task || "";
  caseDescriptionNode.value = caseItem?.description || "";
  caseStepsNode.value = (caseItem?.steps || []).join("\n");
  caseImageUrlsNode.value = "";
  caseImagesUploadNode.value = "";
  currentImages = Array.isArray(caseItem?.images) ? [...caseItem.images] : [];
  renderImages();
}

function selectCase(caseId) {
  selectedCaseId = caseId;
  const current = cases.find((item) => item.id === caseId) || null;
  fillForm(current);
  renderCaseList();
  setStatus("", "");
}

function resetFormForCreate() {
  selectedCaseId = null;
  fillForm(null);
  renderCaseList();
  setStatus("Режим создания нового кейса.", "success");
}

function readFilesAsDataUrls(files) {
  return Promise.all(
    files.map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ""));
          reader.onerror = () => reject(new Error("Не удалось прочитать файл."));
          reader.readAsDataURL(file);
        })
    )
  );
}

async function handleSaveCase(event) {
  event.preventDefault();
  if (!window.CasesStore) return;

  const title = caseTitleNode.value.trim();
  const shortDescription = caseShortDescriptionNode.value.trim();
  const task = caseTaskNode.value.trim();
  const description = caseDescriptionNode.value.trim();
  const steps = caseStepsNode.value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!title || !shortDescription || !task || !description || !steps.length) {
    setStatus("Заполните все обязательные поля.", "error");
    return;
  }

  const urlImages = caseImageUrlsNode.value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  const uploadedFiles = Array.from(caseImagesUploadNode.files || []);
  const uploadedImages = uploadedFiles.length ? await readFilesAsDataUrls(uploadedFiles) : [];
  const nextImages = [...currentImages, ...urlImages, ...uploadedImages];

  const id = selectedCaseId || `case-${Date.now()}`;
  const baseSlug = window.CasesStore.slugify(title);
  const slug = window.CasesStore.ensureUniqueSlug(baseSlug, cases, selectedCaseId);

  const nextCase = {
    id,
    slug,
    title,
    shortDescription,
    task,
    description,
    steps,
    images: nextImages
  };

  const exists = cases.some((item) => item.id === id);
  if (exists) {
    cases = cases.map((item) => (item.id === id ? nextCase : item));
  } else {
    cases = [...cases, nextCase];
  }

  window.CasesStore.saveCasesData(cases);
  selectedCaseId = id;
  fillForm(nextCase);
  renderCaseList();
  setStatus("Кейс сохранен.", "success");
}

function handleDeleteCase() {
  if (!selectedCaseId) {
    setStatus("Сначала выберите кейс для удаления.", "error");
    return;
  }
  cases = cases.filter((item) => item.id !== selectedCaseId);
  window.CasesStore.saveCasesData(cases);
  resetFormForCreate();
  setStatus("Кейс удален.", "success");
}

if (caseForm) {
  caseForm.addEventListener("submit", handleSaveCase);
}
if (createCaseBtn) {
  createCaseBtn.addEventListener("click", resetFormForCreate);
}
if (resetCasesBtn) {
  resetCasesBtn.addEventListener("click", () => {
    if (!window.CasesStore) return;
    if (!window.confirm("Сбросить все кейсы к исходным данным сайта?")) return;
    cases = window.CasesStore.resetCasesData();
    renderCaseList();
    if (cases.length) {
      selectCase(cases[0].id);
    } else {
      resetFormForCreate();
    }
    setStatus("Кейсы сброшены к исходным данным.", "success");
  });
}
if (deleteCaseBtn) {
  deleteCaseBtn.addEventListener("click", handleDeleteCase);
}
if (resetFormBtn) {
  resetFormBtn.addEventListener("click", resetFormForCreate);
}
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    window.location.replace("index.html");
  });
}
if (saveAiSettingsBtn) {
  saveAiSettingsBtn.addEventListener("click", saveAiSettings);
}

const adminNav = document.getElementById("adminNav");
const caseSidebar = document.getElementById("caseSidebar");
const tabPanels = {
  site: document.getElementById("tabSite"),
  cases: document.getElementById("tabCases"),
  ai: document.getElementById("tabAi")
};

function switchAdminTab(tabName) {
  if (!tabPanels[tabName]) return;
  Object.entries(tabPanels).forEach(([name, panel]) => {
    if (panel) panel.hidden = name !== tabName;
  });
  adminNav?.querySelectorAll(".admin-nav-btn").forEach((button) => {
    button.classList.toggle("active", button.getAttribute("data-tab") === tabName);
  });
  if (caseSidebar) {
    caseSidebar.hidden = tabName !== "cases";
  }
}

if (adminNav) {
  adminNav.querySelectorAll(".admin-nav-btn").forEach((button) => {
    button.addEventListener("click", () => {
      switchAdminTab(button.getAttribute("data-tab") || "site");
    });
  });
}

switchAdminTab("site");

fillAiSettings();

if (cases.length) {
  selectCase(cases[0].id);
} else {
  resetFormForCreate();
}
