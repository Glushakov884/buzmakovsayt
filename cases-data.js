const CASES_STORAGE_KEY = "siteCasesDataV1";
const CASES_CONTENT_VERSION = 6;
const CASES_VERSION_KEY = "siteCasesDataVersion";

const DEFAULT_CASES = [
  {
    id: "case-visual",
    slug: "sozdanie-vizuala",
    title: "Создание визуала",
    shortDescription:
      "Визуальная концепция для контентной съёмки: палитра, референсы, образ, реквизит и техническое задание для фотографа.",
    task: "Подготовить понятную визуальную концепцию контентной съёмки — от настроения кадра до технических требований для съёмочной команды.",
    description:
      "Собрали презентацию с палитрой, mood board, списком реквизита, подбором локаций и техзаданием с кадрированием под ленту, сторис и Reels — чтобы съёмка прошла по плану и дала готовый материал для соцсетей.",
    steps: [
      "Сформулировали позиционирование и визуальный характер съёмки.",
      "Собрали палитру, референсы по свету, композиции и образам.",
      "Прописали реквизит, локации и раскадровку ключевых сцен.",
      "Подготовили ТЗ для фотографа с форматами под разные площадки."
    ],
    images: [
      "images/cases/case-visual-overview.png",
      "images/cases/case-visual-concept-title.png",
      "images/cases/case-visual-references.png",
      "images/cases/case-visual-palette.png"
    ]
  },
  {
    id: "case-presentation",
    slug: "prezentacii",
    title: "Презентации",
    shortDescription:
      "Презентация под запуск продукта или услуги: логичная структура, смыслы и визуал, который понятно доносит ценность.",
    task: "Сделать понятную и продающую презентацию — от структуры слайдов до финального визуального оформления.",
    description:
      "Разработали презентацию, которая пошагово ведёт от задачи клиента к решению, закрывает типовые вопросы и помогает уверенно презентовать предложение.",
    steps: [
      "Построили сценарий презентации от проблемы к решению.",
      "Упаковали ключевые преимущества и формат предложения.",
      "Добавили блоки под частые вопросы и возражения.",
      "Оформили слайды в едином стиле для быстрой подачи."
    ],
    images: [
      "images/portfolio/work-coaching.png",
      "images/cases/case-presentation-system.png"
    ]
  },
  {
    id: "case-branding",
    slug: "brending-rebrending",
    title: "Брендинг/Ребрендинг",
    shortDescription:
      "Ребрендинг: палитра, типографика, шаблоны для соцсетей и печатные материалы в едином узнаваемом стиле.",
    task: "Обновить визуальный образ бренда и сделать коммуникацию цельной во всех точках контакта — от соцсетей до офлайн-материалов.",
    description:
      "Пересобрали айдентику: палитру, типографику и графические акценты. Собрали шаблоны для ленты и сторис, мокапы для digital и печатные носители — чтобы бренд выглядел современно и контент выпускался по готовым макетам.",
    steps: [
      "Сформулировали характер бренда и визуальное позиционирование.",
      "Закрепили палитру, шрифты и графические акценты.",
      "Разработали макеты для соцсетей: промо, услуги, преимущества.",
      "Подготовили печатные и digital-носители с мокапами."
    ],
    images: [
      "images/cases/case-branding-overview.png",
      "images/cases/case-branding-phones.png",
      "images/cases/case-branding-feed.png",
      "images/cases/case-branding-posts-duo.png",
      "images/cases/case-branding-discount.png"
    ]
  },
  {
    id: "case-account",
    slug: "vedenie-akkaunta-pod-klyuch",
    title: "Ведение аккаунта под ключ",
    shortDescription:
      "Ведение аккаунта под ключ: визуальная концепция, highlights, лента, сторис и единый стиль публикаций.",
    task: "Выстроить профессиональное присутствие в Instagram и снять с клиента рутину по контенту — от оформления до регулярных публикаций.",
    description:
      "Полностью вели аккаунт: визуальная концепция, highlights, сетка постов и сторис. Акцент — цельная подача, живые кадры и понятная структура рубрик.",
    steps: [
      "Разработали визуальную концепцию и оформление highlights.",
      "Закрепили палитру, шрифты и композиционные принципы.",
      "Собрали сторис-линейки и сценарии публикаций.",
      "Вели ленту, сторис и Reels в едином визуальном ритме."
    ],
    projects: [],
    images: [
      {
        src: "images/cases/case-account-concept.png",
        alt: "Визуальная концепция для Instagram",
        caption: "Визуальная концепция"
      },
      {
        src: "images/cases/case-account-brand.png",
        alt: "Палитра и шрифты",
        caption: "Палитра и шрифты"
      },
      {
        src: "images/cases/case-account-stories-intro.png",
        alt: "Сторис о компании",
        caption: "Сторис о компании"
      },
      {
        src: "images/cases/case-account-stories-examples.png",
        alt: "Примеры сторис",
        caption: "Примеры сторис"
      },
      {
        src: "images/cases/case-account-feed.png",
        alt: "Оформленная лента",
        caption: "Оформленная лента"
      }
    ]
  },
  {
    id: "case-smm",
    slug: "smm",
    title: "СММ",
    shortDescription:
      "SMM-стратегия и регулярный контент: визуальная концепция, контент-план, лента, сторис и Reels в едином стиле.",
    task: "Усилить присутствие бренда в соцсетях: выстроить SMM-стратегию, визуальную систему и регулярные публикации.",
    description:
      "Подготовили SMM-систему: палитру, highlights, гармоничную сетку постов, образовательные и промо-сторис, Reels с единой типографикой и контент-планом.",
    steps: [
      "Провели анализ аудитории и сформировали контент-рубрики.",
      "Собрали визуальную концепцию и оформление highlights.",
      "Закрепили палитру и шрифтовую пару для постов и Reels.",
      "Выстроили контент-план, раскладку ленты и шаблоны сторис."
    ],
    projects: [],
    images: [
      {
        src: "images/cases/case-account-perfectionistin-concept.png",
        alt: "Визуальная концепция для SMM",
        caption: "Визуальная концепция"
      },
      {
        src: "images/cases/case-account-perfectionistin-brand.png",
        alt: "Палитра и шрифты",
        caption: "Палитра и шрифты"
      },
      {
        src: "images/cases/case-account-perfectionistin-stories.png",
        alt: "Примеры сторис",
        caption: "Примеры сторис"
      },
      {
        src: "images/cases/case-account-perfectionistin-stories-grid.png",
        alt: "Сетка сторис",
        caption: "Сторис-сетка"
      },
      {
        src: "images/cases/case-account-perfectionistin-feed-layout.png",
        alt: "Раскладка ленты",
        caption: "Раскладка ленты"
      },
      {
        src: "images/cases/case-account-perfectionistin-feed.png",
        alt: "Лента и Reels",
        caption: "Лента и Reels"
      }
    ]
  },
  {
    id: "case-design-materials",
    slug: "dizayn-praysov-chek-listov-reklamnyh-postov",
    title: "Дизайн прайсов, чек-листов и рекламных постов",
    shortDescription:
      "Подготовили комплект продающих материалов в едином стиле бренда: от понятных прайсов до чек-листов и рекламных постов для соцсетей.",
    task: "Подготовить визуально единый комплект материалов, который помогает продавать услуги и упрощает коммуникацию с клиентом.",
    description:
      "Разработали набор дизайнов под ключ: прайсы для быстрого выбора услуг, чек-листы для повышения доверия и рекламные посты для продвижения в соцсетях.",
    steps: [
      "Оформили прайсы с четкой структурой и понятной подачей стоимости.",
      "Подготовили чек-листы в удобном формате для выдачи клиентам.",
      "Сделали серию рекламных постов под разные офферы и сегменты аудитории.",
      "Собрали единый визуальный стиль, чтобы все материалы выглядели целостно."
    ],
    images: [
      {
        src: "images/cases/case-design-materials-promo-1.png",
        alt: "Рекламный пост для продвижения интенсива",
        caption: "Рекламный пост"
      },
      {
        src: "images/cases/case-design-materials-promo-2.png",
        alt: "Промо-обложка для соцсетей",
        caption: "Промо-обложка"
      }
    ]
  }
];

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-zа-я0-9\s-]/gi, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function normalizeCaseImage(item) {
  if (!item) return null;
  if (typeof item === "string") {
    const src = item.trim();
    return src ? { src, alt: "", caption: "" } : null;
  }
  const src = String(item.src || "").trim();
  if (!src || /^file:\/\//i.test(src) || /^[a-z]:\\/i.test(src)) return null;
  return {
    src,
    alt: String(item.alt || "").trim(),
    caption: String(item.caption || "").trim()
  };
}

function normalizeCaseProject(project) {
  const images = Array.isArray(project?.images)
    ? project.images.map(normalizeCaseImage).filter(Boolean)
    : [];
  return {
    id: String(project?.id || slugify(project?.title || "project")),
    title: String(project?.title || ""),
    subtitle: String(project?.subtitle || ""),
    intro: String(project?.intro || ""),
    steps: Array.isArray(project?.steps) ? project.steps.filter(Boolean).map(String) : [],
    images
  };
}

function normalizeCase(item) {
  const projects = Array.isArray(item?.projects)
    ? item.projects.map(normalizeCaseProject).filter((project) => project.title || project.images.length)
    : [];
  const flatImages = Array.isArray(item?.images)
    ? item.images.map(normalizeCaseImage).filter(Boolean)
    : [];
  const images = projects.length ? projects.flatMap((project) => project.images) : flatImages;

  return {
    id: String(item.id || `case-${Date.now()}`),
    slug: String(item.slug || slugify(item.title || "case")),
    title: String(item.title || "Новый кейс"),
    shortDescription: String(item.shortDescription || ""),
    task: String(item.task || ""),
    description: String(item.description || ""),
    steps: Array.isArray(item.steps) ? item.steps.filter(Boolean).map(String) : [],
    projects,
    images
  };
}

function getImageSrc(image) {
  return typeof image === "string" ? image : image?.src || "";
}

function hasProjectImages(images) {
  return Array.isArray(images) && images.some((item) => String(getImageSrc(item)).startsWith("images/"));
}

function mergeCaseFromDefault(saved, defaults) {
  if (!saved) return normalizeCase(defaults);

  const savedImages = Array.isArray(saved.images) ? saved.images.filter(Boolean) : [];
  const defaultImages = Array.isArray(defaults.images) ? defaults.images.filter(Boolean) : [];
  const shouldUseDefaultBundle =
    defaultImages.length > 0 && !hasProjectImages(savedImages);
  const shouldExpandImages =
    hasProjectImages(defaultImages) &&
    defaultImages.length > savedImages.length &&
    savedImages.every((item) =>
      defaultImages.some((def) => getImageSrc(def) === getImageSrc(item))
    );
  const savedProjects = Array.isArray(saved.projects) ? saved.projects : [];
  const defaultProjects = Array.isArray(defaults.projects) ? defaults.projects : [];
  const shouldUseDefaultProjects =
    defaultProjects.length > 0 &&
    (!savedProjects.length ||
      savedProjects.length !== defaultProjects.length ||
      savedProjects.some((project, index) => project.id !== defaultProjects[index]?.id));

  if (shouldUseDefaultBundle || shouldExpandImages || shouldUseDefaultProjects) {
    return normalizeCase({
      ...defaults,
      ...saved,
      shortDescription: defaults.shortDescription,
      task: defaults.task,
      description: defaults.description,
      steps: defaults.steps,
      projects: defaultProjects.length ? defaultProjects : savedProjects,
      images: hasProjectImages(defaultImages) ? defaultImages : savedImages
    });
  }

  return normalizeCase({
    ...defaults,
    ...saved,
    steps: saved.steps?.length ? saved.steps : defaults.steps,
    images: hasProjectImages(savedImages)
      ? savedImages
      : defaultImages.length
        ? defaultImages
        : savedImages
  });
}

function buildCasesFromParsed(parsed, options = {}) {
  if (!Array.isArray(parsed) || parsed.length === 0) return clone(DEFAULT_CASES);

  const defaultIds = new Set(DEFAULT_CASES.map((item) => item.id));
  const merged = DEFAULT_CASES.map((defaultCase) => {
    const saved = parsed.find((item) => item.id === defaultCase.id);
    return mergeCaseFromDefault(saved, defaultCase);
  });
  const extras = parsed
    .filter((item) => !defaultIds.has(String(item.id)))
    .map(normalizeCase);
  const result = [...merged, ...extras];

  if (options.persistMerged) {
    const shouldPersistMerged = [
      "case-visual",
      "case-branding",
      "case-account",
      "case-smm",
      "case-design-materials"
    ].some((caseId) => {
      const savedCase = parsed.find((item) => item.id === caseId);
      const mergedCase = result.find((item) => item.id === caseId);
      if (!savedCase || !mergedCase) return false;
      if (savedCase.shortDescription !== mergedCase.shortDescription) return true;
      if (savedCase.description !== mergedCase.description) return true;
      const savedProjects = Array.isArray(savedCase.projects) ? savedCase.projects : [];
      const mergedProjects = Array.isArray(mergedCase.projects) ? mergedCase.projects : [];
      if (mergedProjects.length !== savedProjects.length) return true;
      if (!hasProjectImages(mergedCase.images)) return false;
      if (!hasProjectImages(savedCase.images)) return true;
      return mergedCase.images.length > savedCase.images.length;
    });
    if (shouldPersistMerged) {
      saveCasesData(result);
    }
  }

  return result;
}

function getCasesData() {
  try {
    const apiCases =
      typeof window !== "undefined" && window.ApiStore?.isEnabled()
        ? window.ApiStore.getCasesSnapshot()
        : null;
    if (apiCases) {
      return buildCasesFromParsed(apiCases, { persistMerged: false });
    }

    const storedVersion = localStorage.getItem(CASES_VERSION_KEY);
    if (storedVersion !== String(CASES_CONTENT_VERSION)) {
      localStorage.removeItem(CASES_STORAGE_KEY);
      localStorage.setItem(CASES_VERSION_KEY, String(CASES_CONTENT_VERSION));
      return clone(DEFAULT_CASES);
    }

    const raw = localStorage.getItem(CASES_STORAGE_KEY);
    if (!raw) return clone(DEFAULT_CASES);
    const parsed = JSON.parse(raw);
    return buildCasesFromParsed(parsed, { persistMerged: true });
  } catch (error) {
    return clone(DEFAULT_CASES);
  }
}

function saveCasesData(cases) {
  const normalized = cases.map(normalizeCase);
  localStorage.setItem(CASES_STORAGE_KEY, JSON.stringify(normalized));
  localStorage.setItem(CASES_VERSION_KEY, String(CASES_CONTENT_VERSION));

  if (typeof window !== "undefined" && window.ApiStore?.isEnabled()) {
    window.ApiStore.setCasesSnapshot(normalized);
    window.ApiStore.saveCases(normalized).catch(() => {});
  }
}

function resetCasesData() {
  localStorage.removeItem(CASES_STORAGE_KEY);
  localStorage.setItem(CASES_VERSION_KEY, String(CASES_CONTENT_VERSION));
  const defaults = clone(DEFAULT_CASES);

  if (typeof window !== "undefined" && window.ApiStore?.isEnabled()) {
    window.ApiStore.resetCases().catch(() => {});
    window.ApiStore.setCasesSnapshot(defaults);
  }

  return defaults;
}

function ensureUniqueSlug(baseSlug, cases, currentId) {
  const fallback = baseSlug || "new-case";
  let candidate = fallback;
  let index = 1;
  while (cases.some((item) => item.slug === candidate && item.id !== currentId)) {
    candidate = `${fallback}-${index}`;
    index += 1;
  }
  return candidate;
}

const casesStoreApi = {
  getCasesData,
  saveCasesData,
  resetCasesData,
  slugify,
  ensureUniqueSlug,
  DEFAULT_CASES,
  CASES_CONTENT_VERSION,
  normalizeCase
};

if (typeof window !== "undefined") {
  window.CasesStore = casesStoreApi;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = casesStoreApi;
}
