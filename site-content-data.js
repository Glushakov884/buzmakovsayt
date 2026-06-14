const SITE_CONTENT_STORAGE_KEY = "siteContentDataV1";
const SITE_CONTENT_VERSION = 4;
const SITE_CONTENT_VERSION_KEY = "siteContentDataVersion";

const DEFAULT_SITE_CONTENT = {
  meta: {
    title: "buzmakova.visual — визуальные решения для бизнеса",
    description:
      "Презентация услуг buzmakova.visual: визуальный контент, дизайн, сопровождение проектов и удобная связь с клиентами."
  },
  branding: {
    logo: "buzmakova.visual",
    footerBrand: "buzmakova.visual."
  },
  hero: {
    tag: "визуальная коммуникация",
    titleLines: ["Создаю дизайн", "и контент,", "который помогает", "бизнесу продавать"],
    subtitle:
      "SMM, визуал и презентации для экспертов и бизнеса — выстраиваю стиль под вашу нишу и готовлю материалы, которые усиливают доверие и приводят заявки.",
    primaryBtn: "Оставить заявку",
    secondaryBtn: "Смотреть кейсы"
  },
  heroCard: {
    title: "Кому и для кого",
    intro: "Экспертам и бизнесу, которым нужен сильный визуал в соцсетях.",
    services: [
      { title: "Прайсы, чек-листы, посты", description: "Материалы в едином стиле — наглядно и готовы к публикации." },
      { title: "Аккаунт под ключ", description: "Контент, визуал и публикации — живой профиль без рутины." },
      { title: "Презентации", description: "Смыслы, структура и дизайн — удобно показывать продукт." },
      { title: "Создание визуала", description: "Посты, сторис и обложки — под ваш бренд и продажи." },
      { title: "Брендинг / ребрендинг", description: "Узнаваемый, цельный стиль во всех точках контакта." },
      { title: "СММ", description: "Стратегия и оформление — больше вовлечения и заявок." }
    ],
    button: "Связаться"
  },
  about: {
    title: "О себе",
    stats: [
      { value: "5+ лет", label: "в SMM и графическом дизайне" },
      { value: "10+ ниш", label: "от экспертов до малого бизнеса" },
      { value: "Под ключ", label: "визуал, контент и оформление" }
    ],
    paragraphs: [
      "Я Елена — SMM-специалист и графический дизайнер. Более 5 лет помогаю брендам и экспертам выглядеть профессионально в соцсетях, провожу консультации и создаю визуал для блогов.",
      "Работала в разных нишах — школа фотографии, косметология, траволечение, вязание игрушек, фотограф, нутрициолог и др. — и научилась быстро понимать, что нужно каждой аудитории. Этот опыт помогает подбирать решения под задачу: от фирменного стиля до личного бренда эксперта."
    ],
    note: "Работаю структурно: обсуждаем задачу, согласуем этапы и довожу проект до готового визуального результата.",
    photo: "images/about/author.png",
    photoAlt: "Портрет автора buzmakova.visual",
    instagram: "https://www.instagram.com/buzmakova.visual/",
    telegram: "https://t.me/ElenaBuzmakovaa"
  },
  certificates: {
    title: "Сертификаты и обучение",
    subtitle: "Подтверждённая экспертиза в SMM, визуале и контенте — постоянно прокачиваю навыки",
    items: [
      {
        src: "images/certificates/cert-smm-course.png",
        alt: "Сертификат о прохождении курса SMM, 60 уроков, MIRA SCHOOL",
        caption: "SMM-курс, 60 уроков · MIRA SCHOOL · 2022",
        ariaLabel: "Открыть сертификат: курс SMM, 60 уроков"
      },
      {
        src: "images/certificates/cert-smm-first-step.png",
        alt: "Сертификат начинающего SMM-специалиста, практикум «Первый шаг»",
        caption: "Практикум «Первый шаг» · SMM · 2022",
        ariaLabel: "Открыть сертификат: практикум «Первый шаг»"
      },
      {
        src: "images/certificates/cert-brand-visualizer.png",
        alt: "Сертификат начинающего визуализатора бренда, MIRA SCHOOL",
        caption: "Визуализатор бренда · MIRA SCHOOL · 2022",
        ariaLabel: "Открыть сертификат: визуализатор бренда"
      },
      {
        src: "images/certificates/cert-smm-hackathon.png",
        alt: "Сертификат начинающего SMM-специалиста, хакатон",
        caption: "SMM-хакатон · MIRA SCHOOL · 2021",
        ariaLabel: "Открыть сертификат: SMM-хакатон"
      }
    ]
  },
  casesSection: {
    title: "Кейсы",
    subtitle: "Примеры задач, которые я уже решила"
  },
  portfolio: {
    title: "Примеры моих работ",
    subtitle: "Витрина визуальных решений для брендов, соцсетей и презентаций",
    items: [
      {
        src: "images/portfolio/work-visual-concept.png",
        alt: "Визуальная концепция контентной съёмки",
        caption: "Визуальная концепция съёмки",
        wide: false
      },
      {
        src: "images/portfolio/work-talk-easy.png",
        alt: "Мобильный лендинг школы английского Talk Easy",
        caption: "Лендинг Talk Easy",
        wide: false
      },
      {
        src: "images/portfolio/work-boutique-flowers.png",
        alt: "Визуал для цветочного бутика BOUTIQUE flowers",
        caption: "BOUTIQUE flowers",
        wide: false
      },
      {
        src: "images/portfolio/work-grooming.png",
        alt: "Контент для груминг-студии",
        caption: "Груминг-студия",
        wide: false
      },
      {
        src: "images/portfolio/work-cinema-intensive.png",
        alt: "Промо интенсива «С первого дубля»",
        caption: "Интенсив «С первого дубля»",
        wide: false
      },
      {
        src: "images/portfolio/work-personal-story.png",
        alt: "Визуал «Создание личной истории»",
        caption: "Создание личной истории",
        wide: false
      },
      {
        src: "images/portfolio/work-coaching.png",
        alt: "Презентация для онлайн-школы английского языка",
        caption: "Презентация для онлайн-школы английского языка",
        wide: false,
        full: true
      },
      {
        src: "images/portfolio/work-perfectionistin-augsburg.png",
        alt: "Визуальная концепция для perfectionistin_augsburg, Аугсбург",
        caption: "perfectionistin_augsburg",
        wide: false,
        full: true
      },
      {
        src: "images/portfolio/work-maries-pflegedienst.png",
        alt: "Визуальная концепция для maries.pflegedienst, Мюнхен",
        caption: "maries.pflegedienst",
        wide: false,
        full: true
      }
    ]
  },
  contact: {
    tag: "Связаться",
    title: "Расскажите о задаче — подберём формат",
    lead:
      "Нужен визуал, SMM, презентация или всё сразу? Напишите в мессенджер — разберём нишу, цель и что хотите получить на выходе. Предложу понятный план без лишней бюрократии.",
    benefits: [],
    offersTitle: "",
    offers: [],
    steps: [],
    panel: {
      badge: "Ответ в течение дня",
      title: "Начнём с короткого сообщения",
      text: "Достаточно пары строк: чем занимаетесь, что нужно сделать и к какому сроку. Instagram или Telegram — как вам удобнее.",
      checklistTitle: "",
      checklist: ["Визуал для соцсетей", "Презентация под запуск", "SMM и контент под ключ"],
      stats: [],
      instagramUrl: "https://www.instagram.com/buzmakova.visual/",
      telegramUrl: "https://t.me/ElenaBuzmakovaa",
      instagramBtn: "Написать в Instagram",
      telegramBtn: "Написать в Telegram",
      note: "Без длинных брифов — сразу к делу."
    }
  }
};

function cloneContent(data) {
  return JSON.parse(JSON.stringify(data));
}

function normalizeString(value, fallback = "") {
  return String(value ?? fallback).trim();
}

function normalizeServiceItem(item) {
  return {
    title: normalizeString(item?.title, "Услуга"),
    description: normalizeString(item?.description)
  };
}

function normalizeStatItem(item) {
  return {
    value: normalizeString(item?.value, "—"),
    label: normalizeString(item?.label)
  };
}

function normalizeCertificateItem(item) {
  return {
    src: normalizeString(item?.src),
    alt: normalizeString(item?.alt, "Сертификат"),
    caption: normalizeString(item?.caption),
    ariaLabel: normalizeString(item?.ariaLabel, "Открыть сертификат")
  };
}

function normalizePortfolioItem(item) {
  const fit = item?.fit === "contain" ? "contain" : "cover";
  const full = Boolean(item?.full);
  return {
    src: normalizeString(item?.src),
    alt: normalizeString(item?.alt, "Пример работы"),
    caption: normalizeString(item?.caption),
    wide: full ? false : Boolean(item?.wide),
    full,
    fit
  };
}

function normalizeOfferItem(item) {
  return {
    strong: normalizeString(item?.strong),
    text: normalizeString(item?.text)
  };
}

function normalizeStepItem(item, index) {
  return {
    label: normalizeString(item?.label, `Шаг ${index + 1}`),
    title: normalizeString(item?.title, "Шаг"),
    text: normalizeString(item?.text)
  };
}

function normalizeBenefitItem(item) {
  return {
    title: normalizeString(item?.title, "Преимущество"),
    text: normalizeString(item?.text)
  };
}

function pickContentArray(sourceItems, defaultItems, mapItem, filterItem = () => true) {
  const mapped = Array.isArray(sourceItems)
    ? sourceItems.map(mapItem).filter(filterItem)
    : [];
  return mapped.length
    ? mapped
    : defaultItems.map(mapItem).filter(filterItem);
}

function normalizeSiteContent(raw) {
  const source = raw && typeof raw === "object" ? raw : {};
  const defaults = DEFAULT_SITE_CONTENT;

  return {
    meta: {
      title: normalizeString(source.meta?.title, defaults.meta.title),
      description: normalizeString(source.meta?.description, defaults.meta.description)
    },
    branding: {
      logo: normalizeString(source.branding?.logo, defaults.branding.logo),
      footerBrand: normalizeString(source.branding?.footerBrand, defaults.branding.footerBrand)
    },
    hero: {
      tag: normalizeString(source.hero?.tag, defaults.hero.tag),
      titleLines: Array.isArray(source.hero?.titleLines) && source.hero.titleLines.length
        ? source.hero.titleLines.map((line) => normalizeString(line)).filter(Boolean)
        : [...defaults.hero.titleLines],
      subtitle: normalizeString(source.hero?.subtitle, defaults.hero.subtitle),
      primaryBtn: normalizeString(source.hero?.primaryBtn, defaults.hero.primaryBtn),
      secondaryBtn: normalizeString(source.hero?.secondaryBtn, defaults.hero.secondaryBtn)
    },
    heroCard: {
      title: normalizeString(source.heroCard?.title, defaults.heroCard.title),
      intro: normalizeString(source.heroCard?.intro, defaults.heroCard.intro),
      services: Array.isArray(source.heroCard?.services) && source.heroCard.services.length
        ? source.heroCard.services.map(normalizeServiceItem)
        : defaults.heroCard.services.map(normalizeServiceItem),
      button: normalizeString(source.heroCard?.button, defaults.heroCard.button)
    },
    about: {
      title: normalizeString(source.about?.title, defaults.about.title),
      stats: Array.isArray(source.about?.stats) && source.about.stats.length
        ? source.about.stats.map(normalizeStatItem)
        : defaults.about.stats.map(normalizeStatItem),
      paragraphs: Array.isArray(source.about?.paragraphs) && source.about.paragraphs.length
        ? source.about.paragraphs.map((p) => normalizeString(p)).filter(Boolean)
        : [...defaults.about.paragraphs],
      note: normalizeString(source.about?.note, defaults.about.note),
      photo: normalizeString(source.about?.photo, defaults.about.photo) || defaults.about.photo,
      photoAlt: normalizeString(source.about?.photoAlt, defaults.about.photoAlt),
      instagram: normalizeString(source.about?.instagram, defaults.about.instagram),
      telegram: normalizeString(source.about?.telegram, defaults.about.telegram)
    },
    certificates: {
      title: normalizeString(source.certificates?.title, defaults.certificates.title),
      subtitle: normalizeString(source.certificates?.subtitle, defaults.certificates.subtitle),
      items: pickContentArray(
        source.certificates?.items,
        defaults.certificates.items,
        normalizeCertificateItem,
        (item) => Boolean(item.src)
      )
    },
    casesSection: {
      title: normalizeString(source.casesSection?.title, defaults.casesSection.title),
      subtitle: normalizeString(source.casesSection?.subtitle, defaults.casesSection.subtitle)
    },
    portfolio: {
      title: normalizeString(source.portfolio?.title, defaults.portfolio.title),
      subtitle: normalizeString(source.portfolio?.subtitle, defaults.portfolio.subtitle),
      items: pickContentArray(
        source.portfolio?.items,
        defaults.portfolio.items,
        normalizePortfolioItem,
        (item) => Boolean(item.src)
      )
    },
    contact: {
      tag: normalizeString(source.contact?.tag, defaults.contact.tag),
      title: normalizeString(source.contact?.title, defaults.contact.title),
      lead: normalizeString(source.contact?.lead, defaults.contact.lead),
      benefits: Array.isArray(source.contact?.benefits) && source.contact.benefits.length
        ? source.contact.benefits.map(normalizeBenefitItem)
        : defaults.contact.benefits.map(normalizeBenefitItem),
      offersTitle: normalizeString(source.contact?.offersTitle, defaults.contact.offersTitle),
      offers: Array.isArray(source.contact?.offers) && source.contact.offers.length
        ? source.contact.offers.map(normalizeOfferItem)
        : defaults.contact.offers.map(normalizeOfferItem),
      steps: Array.isArray(source.contact?.steps) && source.contact.steps.length
        ? source.contact.steps.map(normalizeStepItem)
        : defaults.contact.steps.map(normalizeStepItem),
      panel: {
        badge: normalizeString(source.contact?.panel?.badge, defaults.contact.panel.badge),
        title: normalizeString(source.contact?.panel?.title, defaults.contact.panel.title),
        text: normalizeString(source.contact?.panel?.text, defaults.contact.panel.text),
        checklistTitle: normalizeString(
          source.contact?.panel?.checklistTitle,
          defaults.contact.panel.checklistTitle
        ),
        checklist: Array.isArray(source.contact?.panel?.checklist) && source.contact.panel.checklist.length
          ? source.contact.panel.checklist.map((item) => normalizeString(item)).filter(Boolean)
          : [...defaults.contact.panel.checklist],
        stats: Array.isArray(source.contact?.panel?.stats) && source.contact.panel.stats.length
          ? source.contact.panel.stats.map(normalizeStatItem)
          : defaults.contact.panel.stats.map(normalizeStatItem),
        instagramUrl: normalizeString(source.contact?.panel?.instagramUrl, defaults.contact.panel.instagramUrl),
        telegramUrl: normalizeString(source.contact?.panel?.telegramUrl, defaults.contact.panel.telegramUrl),
        instagramBtn: normalizeString(source.contact?.panel?.instagramBtn, defaults.contact.panel.instagramBtn),
        telegramBtn: normalizeString(source.contact?.panel?.telegramBtn, defaults.contact.panel.telegramBtn),
        note: normalizeString(source.contact?.panel?.note, defaults.contact.panel.note)
      }
    }
  };
}

function getSiteContent() {
  try {
    const apiContent =
      typeof window !== "undefined" && window.ApiStore?.isEnabled()
        ? window.ApiStore.getSiteContentSnapshot()
        : null;
    if (apiContent) {
      return normalizeSiteContent(apiContent);
    }

    const storedVersion = localStorage.getItem(SITE_CONTENT_VERSION_KEY);
    if (storedVersion !== String(SITE_CONTENT_VERSION)) {
      localStorage.removeItem(SITE_CONTENT_STORAGE_KEY);
      localStorage.setItem(SITE_CONTENT_VERSION_KEY, String(SITE_CONTENT_VERSION));
      return cloneContent(DEFAULT_SITE_CONTENT);
    }

    const raw = localStorage.getItem(SITE_CONTENT_STORAGE_KEY);
    if (!raw) return cloneContent(DEFAULT_SITE_CONTENT);
    return normalizeSiteContent(JSON.parse(raw));
  } catch (error) {
    return cloneContent(DEFAULT_SITE_CONTENT);
  }
}

function saveSiteContent(content) {
  const normalized = normalizeSiteContent(content);
  localStorage.setItem(SITE_CONTENT_STORAGE_KEY, JSON.stringify(normalized));
  localStorage.setItem(SITE_CONTENT_VERSION_KEY, String(SITE_CONTENT_VERSION));

  if (typeof window !== "undefined" && window.ApiStore?.isEnabled()) {
    window.ApiStore.setSiteContentSnapshot(normalized);
    window.ApiStore.saveSiteContent(normalized).catch(() => {});
  }

  return normalized;
}

function resetSiteContent() {
  localStorage.removeItem(SITE_CONTENT_STORAGE_KEY);
  localStorage.setItem(SITE_CONTENT_VERSION_KEY, String(SITE_CONTENT_VERSION));
  const defaults = cloneContent(DEFAULT_SITE_CONTENT);

  if (typeof window !== "undefined" && window.ApiStore?.isEnabled()) {
    window.ApiStore.resetSiteContent().catch(() => {});
    window.ApiStore.setSiteContentSnapshot(defaults);
  }

  return defaults;
}

const siteContentStoreApi = {
  getSiteContent,
  saveSiteContent,
  resetSiteContent,
  normalizeSiteContent,
  DEFAULT_SITE_CONTENT: cloneContent(DEFAULT_SITE_CONTENT)
};

if (typeof window !== "undefined") {
  window.SiteContentStore = siteContentStoreApi;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ...siteContentStoreApi,
    DEFAULT_SITE_CONTENT,
    SITE_CONTENT_STORAGE_KEY
  };
}
