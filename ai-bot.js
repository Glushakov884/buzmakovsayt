const aiBotToggle = document.getElementById("aiBotToggle");
const aiBotPanel = document.getElementById("aiBotPanel");
const aiBotClose = document.getElementById("aiBotClose");
const aiBotMessages = document.getElementById("aiBotMessages");
const aiBotForm = document.getElementById("aiBotForm");
const aiBotInput = document.getElementById("aiBotInput");
const aiBotPanelRoot = document.getElementById("aiBotPanel");

const AI_BOT_API_KEY_STORAGE = "aiBotApiKey";
const AI_BOT_SETTINGS_STORAGE = "aiBotSettingsV1";
const DEFAULT_AI_BOT_SETTINGS = {
  mood: "friendly",
  mode: "sales"
};

function getAiBotSettings() {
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

const SITE_SERVICES = [
  {
    title: "Дизайн прайсов, чек-листов и рекламных постов",
    shortTitle: "Прайсы, чек-листы, посты",
    summary: "Материалы в едином стиле — наглядно и готовы к публикации.",
    includes:
      "Прайсы с понятной структурой, чек-листы, инфографика и рекламные посты в едином визуальном стиле бренда."
  },
  {
    title: "Ведение аккаунта под ключ",
    shortTitle: "Аккаунт под ключ",
    summary: "Контент, визуал и публикации — живой профиль без рутины.",
    includes:
      "Контент-план, визуал для постов и сторис, тексты, оформление профиля, публикации и развитие аккаунта без вашего участия."
  },
  {
    title: "Презентации",
    shortTitle: "Презентации",
    summary: "Смыслы, структура и дизайн — удобно показывать продукт клиентам и партнёрам.",
    includes:
      "Структура, тексты, визуал и оформление слайдов в едином стиле — от логики подачи до финального дизайна под вашу нишу."
  },
  {
    title: "Создание визуала",
    shortTitle: "Создание визуала",
    summary: "Посты, сторис и обложки — под ваш бренд и продажи.",
    includes:
      "Оформление ленты и сторис, шаблоны для контента, обложки highlights и визуальная система для регулярных публикаций."
  },
  {
    title: "Брендинг/Ребрендинг",
    shortTitle: "Брендинг / ребрендинг",
    summary: "Узнаваемый, цельный стиль во всех точках контакта с клиентом.",
    includes:
      "Визуальная концепция, цвета, шрифты, правила оформления, материалы для соцсетей и базовый гайд по применению стиля."
  },
  {
    title: "СММ",
    shortTitle: "СММ",
    summary: "Стратегия и оформление — больше вовлечения и заявок из профиля.",
    includes:
      "SMM-стратегия, контент-рубрики, контент-план, оформление ленты и сторис, рекомендации по росту охватов и вовлечённости."
  }
];

const PRESENTATION_SIZE_OPTIONS = [
  { id: "small", label: "Маленькая (до 10 слайдов)" },
  { id: "medium", label: "Средняя (11-20 слайдов)" },
  { id: "large", label: "Большая (21-35 слайдов)" }
];

function buildPriceRedirectAnswer(serviceName) {
  const contacts = getContactLinks();
  const servicePart = serviceName ? ` по услуге «${serviceName}»` : "";
  return [
    `Стоимость${servicePart} рассчитывается индивидуально под каждого клиента — зависит от объёма, формата и сроков.`,
    "Чтобы предложить оптимальный вариант, напишите нам:",
    contacts.instagram ? `Instagram: ${contacts.instagram}` : "Instagram: @buzmakova.visual",
    contacts.telegram ? `Telegram: ${contacts.telegram}` : "Telegram: @ElenaBuzmakovaa"
  ].join(" ");
}

function buildServicesOverviewText() {
  return SITE_SERVICES.map((service) => `• ${service.shortTitle} — ${service.summary}`).join(" ");
}

function buildSystemPrompt(settings) {
  const moodMap = {
    friendly: "Тон: теплый, дружелюбный, простой.",
    expert: "Тон: экспертный, структурный, уверенный.",
    premium: "Тон: премиальный, аккуратный, профессиональный."
  };
  const modeMap = {
    balanced: "Режим: сбалансированный, давать конкретику и следующий шаг.",
    sales: "Режим: продажа, мягко вести к заявке и блоку Связаться.",
    support: "Режим: поддержка, больше эмпатии и спокойного объяснения."
  };
  const servicesBrief = SITE_SERVICES.map((service) => `${service.title}: ${service.summary}`).join(" ");
  return [
    "Ты помощник сайта buzmakova.visual — SMM и графический дизайн для экспертов и малого бизнеса.",
    "Отвечай коротко, уверенно и по делу на русском языке.",
    "Говори от лица команды: 'мы можем предложить', 'мы поможем', 'для вас подойдёт'.",
    "Не используй формулировки от лица исполнителя: не пиши 'я сделаю', 'я подготовлю', 'я оформлю'.",
    "Никогда не называй конкретные цены и не придумывай прайс. Стоимость всегда индивидуальна — направляй в Instagram @buzmakova.visual или Telegram @ElenaBuzmakovaa.",
    "Никогда не пиши общих фраз вроде 'расскажите подробнее', если уже можно дать конкретное предложение.",
    "Всегда предлагай следующий шаг: бесплатный разбор задачи, бриф, срок, формат работы и блок «Связаться».",
    `Услуги на сайте: ${servicesBrief}`,
    "Форматы сотрудничества: разовый заказ, пакет материалов или сопровождение на постоянной основе.",
    "Сроки: в среднем 5–14 дней. Срочный формат возможен.",
    "Контакты: Instagram @buzmakova.visual, Telegram @ElenaBuzmakovaa. Ответ в течение дня.",
    "Опыт: 5+ лет в SMM и дизайне, 10+ ниш. Сертификаты — в разделе «Сертификаты и обучение».",
    moodMap[settings.mood],
    modeMap[settings.mode]
  ].join(" ");
}

const aiHistory = [
  { role: "system", content: buildSystemPrompt(getAiBotSettings()) }
];

const CONTACT_HINT =
  "Если хотите, начнём с бесплатного разбора задачи — напишите нишу, цель и что нужно на выходе (визуал, SMM, презентация или комплекс).";

const conversationState = {
  lastIntent: null,
  lastNiche: null,
  userHasInteracted: false
};

function applyMoodAndMode(text, settings) {
  const moodPrefix = {
    friendly: "",
    expert: "По практике: ",
    premium: "С удовольствием поможем. "
  };
  const modeSuffix = {
    balanced: "",
    sales: " Если хотите, можем сразу перейти к брифу и старту работ.",
    support: " Мы рядом и поможем спокойно пройти каждый шаг."
  };
  return `${moodPrefix[settings.mood] || ""}${text}${modeSuffix[settings.mode] || ""}`.trim();
}

function pickRandom(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return items[Math.floor(Math.random() * items.length)];
}

const BOT_LIBRARY = {
  presentationIT: [
    "Отличный запрос. Для IT-компании мы можем предложить презентацию, которая понятно объясняет ваш продукт и усиливает продажи.",
    "Супер задача. Для IT-проекта мы можем предложить презентацию с акцентом на ценность решения, а не только на функции.",
    "Да, мы можем упаковать IT-продукт в понятные слайды для клиентов и партнеров."
  ],
  presentationITStructure: [
    "Базовая структура: проблема рынка → ваше решение → как работает продукт → выгоды → кейсы → тарифы → следующий шаг.",
    "Обычно работает такой сценарий: боль клиента → ваш сервис → демонстрация результата → доверие (кейсы/цифры) → оффер.",
    "Предлагаю структуру: контекст → продукт → преимущества → примеры внедрения → стоимость/формат → CTA."
  ],
  presentationGeneral: [
    "Да, мы можем предложить презентацию под вашу задачу: структура, тексты и визуал в едином стиле.",
    "Мы можем предложить формат презентации, который легко читать и удобно показывать на встречах и созвонах.",
    "Для вас подойдет продающая презентация: от логики слайдов до финального визуала."
  ],
  price: [
    "Стоимость рассчитывается индивидуально под каждого клиента — зависит от объёма, формата и сроков.",
    "Цена формируется под вашу задачу. Напишите нам — предложим оптимальный вариант без лишних уточнений.",
    "У каждого проекта своя стоимость. Лучше обсудить детали напрямую — так быстрее получите точный ответ."
  ],
  deadline: [
    "В среднем от 5 до 14 дней. Срочный формат тоже возможен.",
    "Обычно срок 5-14 дней, в зависимости от объема и количества правок.",
    "Реалистичный диапазон: 1-2 недели. Точный срок скажу после короткого брифа."
  ],
  services: [
    "На сайте шесть направлений: прайсы и рекламные материалы, ведение аккаунта, презентации, визуал для соцсетей, брендинг и SMM.",
    "Можем взять разовую задачу или сопровождать на постоянной основе — от одного материала до полного оформления профиля.",
    "Подберём формат под цель: заявки, запуск, узнаваемость — от визуала и SMM до презентаций и брендинга."
  ],
  visual: [
    "По визуалу для соцсетей оформляем ленту, сторис, обложки и шаблоны — всё в едином стиле под ваш бренд и продажи.",
    "Создаём узнаваемый визуальный стиль аккаунта: шаблоны, палитра, композиция и материалы для регулярного контента.",
    "Визуал помогает цеплять внимание и поддерживать продажи — посты, сторис и обложки под вашу нишу."
  ],
  account: [
    "Ведение под ключ — контент-план, визуал, тексты, публикации и развитие профиля без вашей рутины.",
    "Берём аккаунт в работу полностью: от стратегии до сторис и ленты, чтобы профиль выглядел живым и профессионально.",
    "Можем передать рутину полностью или взять только часть задач — формат гибкий."
  ],
  materials: [
    "Оформляем прайсы, чек-листы, инфографику и рекламные посты — материалы наглядно показывают услуги и выгоды.",
    "Готовим комплект продающих материалов в едином стиле: от прайсов до рекламных постов для соцсетей.",
    "Материалы под ключ — понятная структура, единый визуал и готовность к публикации."
  ],
  branding: [
    "По брендингу мы можем предложить обновление айдентики, цветовой системы, типографики и правил использования стиля.",
    "В ребрендинге мы обычно пересобираем визуальный образ, чтобы бренд выглядел современно и узнаваемо.",
    "С брендингом мы можем помочь: от позиционирования до финального визуального гайда."
  ],
  smm: [
    "По SMM выстраиваем стратегию, контент-рубрики и оформление ленты и сторис — фокус на вовлечении и заявках из профиля.",
    "SMM включает анализ аудитории, контент-план, визуальный стиль и рекомендации по росту охватов.",
    "Помогаем усилить присутствие бренда в соцсетях: от стратегии до регулярной коммуникации с аудиторией."
  ],
  cases: [
    "Кейсы — в разделе «Кейсы» на сайте: создание визуала, презентации, брендинг, ведение аккаунта, SMM и дизайн материалов.",
    "Примеры работ также в «Примерах моих работ» — витрина визуальных решений для брендов, соцсетей и презентаций.",
    "В кейсах видно, как решаются задачи в разных нишах — от визуала до презентаций и SMM."
  ],
  contact: [
    "Напишите в Instagram @buzmakova.visual или Telegram @ElenaBuzmakovaa — ответим в течение дня с конкретными рекомендациями.",
    "Самый быстрый путь — блок «Связаться» на сайте. Начнём с бесплатного разбора задачи.",
    "Для старта достаточно короткого сообщения: ниша, цель и что нужно на выходе — без длинных брифов."
  ],
  fallback: [
    "Опишите задачу в 1-2 предложениях, и мы сразу предложим подходящий формат, сроки и структуру работ.",
    "Напишите, что именно нужно сделать, и мы сразу предложим конкретный план действий без лишних уточнений.",
    "Мы можем сразу предложить решение под вашу задачу: цель, формат, сроки и следующий шаг."
  ],
  recommendation: [
    "Рекомендую начать с короткого брифа: цель, аудитория, где будет использоваться материал и желаемый срок.",
    "Оптимально стартовать с брифа на 5 минут: так можно точно рассчитать формат и сроки.",
    "Лучший следующий шаг — зафиксировать цель и площадку, после этого сразу собирается рабочая структура."
  ],
  clarification: [
    "Чтобы дать максимально точный вариант, укажите цель: продажи, упаковка услуги или презентация для партнеров.",
    "Уточните, где будете использовать результат: сайт, соцсети, созвон или личная встреча.",
    "Напишите, для кого материал: холодная аудитория, текущие клиенты или партнеры."
  ],
  faq: [
    "Частый вопрос: сколько длится проект? Обычно от 5 до 14 дней, в зависимости от объема.",
    "Частый вопрос: можно ли срочно? Да, возможен экспресс-формат при наличии окна в графике.",
    "Частый вопрос: что нужно на старте? Короткий бриф с целью, примерами и желаемым сроком."
  ]
};

const PREPARED_FAQ = [
  {
    question: "Какие услуги вы предлагаете?",
    answer:
      "На сайте шесть направлений: прайсы, чек-листы и рекламные посты; ведение аккаунта под ключ; презентации; создание визуала для соцсетей; брендинг / ребрендинг; SMM. Работаем с экспертами и малым бизнесом — разово или на постоянной основе: от одного материала до полного оформления и ведения профиля.",
    followUp: ["Что входит в презентацию?", "Сколько стоит?", "Как начать работу?"]
  },
  {
    question: "Сколько стоит?",
    answer:
      "Стоимость рассчитывается индивидуально под каждого клиента — зависит от объёма, формата и сроков. Напишите нам, и мы предложим оптимальный вариант: Instagram @buzmakova.visual или Telegram @ElenaBuzmakovaa.",
    followUp: ["Какие услуги вы предлагаете?", "Как связаться?", "Как начать работу?"]
  },
  {
    question: "Делаете прайсы и чек-листы?",
    answer:
      "Да. Оформляем прайсы, чек-листы, инфографику и рекламные посты. Материалы наглядно показывают услуги и выгоды, готовы к публикации в едином стиле бренда.",
    followUp: ["Что входит в создание визуала?", "Какие услуги вы предлагаете?", "Как связаться?"]
  },
  {
    question: "Что входит в презентацию?",
    answer:
      "Структура, тексты, визуал и оформление слайдов в едином стиле. Смыслы и логика подачи — чтобы материал было удобно показывать клиентам и партнёрам на созвоне, встрече или в PDF. Адаптируем под вашу нишу.",
    followUp: ["Сколько стоит?", "Сколько длится проект?", "Как начать работу?"]
  },
  {
    question: "Что входит в SMM?",
    answer:
      "SMM-стратегия, анализ аудитории, контент-рубрики, контент-план, оформление ленты и сторис и рекомендации по росту охватов и вовлечённости. Фокус — усилить присутствие бренда в соцсетях и заявки из профиля.",
    followUp: ["Сколько стоит?", "Что входит в ведение аккаунта?", "Как связаться?"]
  },
  {
    question: "Что входит в ведение аккаунта?",
    answer:
      "Полное сопровождение: контент-план, визуал для постов и сторис, тексты, оформление профиля, публикации и развитие аккаунта. Можно передать рутину полностью или взять только часть задач.",
    followUp: ["Сколько стоит?", "Что входит в SMM?", "Как начать работу?"]
  },
  {
    question: "Что входит в создание визуала?",
    answer:
      "Оформление ленты и сторис, шаблоны для разных типов контента, обложки highlights и визуальная система для регулярных публикаций. Цель — узнаваемый стиль, который цепляет внимание и поддерживает продажи.",
    followUp: ["Сколько стоит?", "Что входит в SMM?", "Как начать работу?"]
  },
  {
    question: "Что входит в брендинг?",
    answer:
      "Обновление визуального образа: айдентика, цветовая система, типографика, правила оформления для соцсетей и презентаций, базовый гайд для единообразного использования стиля.",
    followUp: ["Сколько стоит?", "Какие услуги вы предлагаете?", "Как начать работу?"]
  },
  {
    question: "Сколько длится проект?",
    answer:
      "В среднем 5–14 дней — от разовых материалов до комплексного оформления. Точный срок зависит от объёма, правок и загрузки. Срочный формат возможен — обсудим при брифе.",
    followUp: ["Можно ли срочно?", "Что нужно для старта?", "Как связаться?"]
  },
  {
    question: "Можно ли срочно?",
    answer:
      "Да, экспресс-формат возможен при наличии окна в графике. Напишите задачу и желаемый дедлайн — сразу скажем, успеваем ли в срок.",
    followUp: ["Сколько длится проект?", "Что нужно для старта?", "Как связаться?"]
  },
  {
    question: "Можно заказать разово?",
    answer:
      "Да: презентацию, пакет постов, прайс, оформление профиля, отдельный визуал или рекламные материалы. При необходимости позже перейдём на регулярное сопровождение.",
    followUp: ["Сколько стоит?", "Какие услуги вы предлагаете?", "Как начать работу?"]
  },
  {
    question: "Что нужно для старта?",
    answer:
      "Короткое сообщение в Instagram или Telegram: ниша и цель (заявки, запуск, узнаваемость), что нужно (визуал, SMM, презентация или комплекс), сроки и 1–2 примера, которые нравятся. Начнём с бесплатного разбора задачи.",
    followUp: ["Как связаться?", "Как начать работу?", "Какие услуги вы предлагаете?"]
  },
  {
    question: "Как начать работу?",
    answer:
      "Шаг 1 — напишите в мессенджер: ниша, цель и желаемый результат. Шаг 2 — согласуем формат: разовый заказ, пакет или сопровождение. Шаг 3 — план, сроки и визуальная концепция, затем старт работы.",
    followUp: ["Как связаться?", "Что нужно для старта?", "Сколько длится проект?"]
  },
  {
    question: "Как связаться?",
    answer:
      "Instagram @buzmakova.visual или Telegram @ElenaBuzmakovaa — также блок «Связаться» внизу сайта. Ответим в течение дня с конкретными рекомендациями, без «воды» и длинных брифов.",
    followUp: ["Что нужно для старта?", "Как начать работу?", "Можно ли срочно?"]
  },
  {
    question: "Где посмотреть кейсы?",
    answer:
      "Раздел «Кейсы» — примеры по всем направлениям: визуал, презентации, брендинг, ведение аккаунта, SMM и дизайн материалов. Также «Примеры моих работ» — витрина визуальных решений для брендов и соцсетей.",
    followUp: ["Какие услуги вы предлагаете?", "Сколько стоит?", "Как связаться?"]
  },
  {
    question: "С какими нишами вы работаете?",
    answer:
      "Более 10 ниш: школа фотографии, косметология, траволечение, handmade, фотограф, нутрициолог, коучинг, образование и другие. Быстро подстраиваем визуал и подачу под вашу аудиторию.",
    followUp: ["Где посмотреть кейсы?", "Есть ли опыт и обучение?", "Как связаться?"]
  },
  {
    question: "Есть ли опыт и обучение?",
    answer:
      "Елена — SMM-специалист и графический дизайнер, 5+ лет опыта, 10+ ниш. Обучение по SMM и визуалу бренда — сертификаты в разделе «Сертификаты и обучение»: курсы MIRA SCHOOL, практикум «Первый шаг», визуализатор бренда, SMM-хакатон.",
    followUp: ["Где посмотреть кейсы?", "С какими нишами вы работаете?", "Как связаться?"]
  }
];

const DEFAULT_QUICK_FAQ_QUESTIONS = [
  "Какие услуги вы предлагаете?",
  "Сколько стоит?",
  "Делаете прайсы и чек-листы?",
  "Что входит в ведение аккаунта?",
  "Сколько длится проект?",
  "Можно заказать разово?",
  "Что нужно для старта?",
  "Где посмотреть кейсы?",
  "Как связаться?",
  "Как начать работу?"
];

let aiBotQuickFaqs = null;

function addBotMessage(text) {
  if (!aiBotMessages) return;
  const message = document.createElement("div");
  message.className = "ai-bot-message bot";
  message.textContent = text;
  aiBotMessages.appendChild(message);
  aiBotMessages.scrollTop = aiBotMessages.scrollHeight;
}

function typeBotMessage(text, speedMs = 10) {
  if (!aiBotMessages) return;

  const message = document.createElement("div");
  message.className = "ai-bot-message bot is-typing";
  aiBotMessages.appendChild(message);
  aiBotMessages.scrollTop = aiBotMessages.scrollHeight;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    message.textContent = text;
    message.classList.remove("is-typing");
    aiBotMessages.scrollTop = aiBotMessages.scrollHeight;
    return;
  }

  let index = 0;
  const tick = () => {
    message.textContent = text.slice(0, index);
    aiBotMessages.scrollTop = aiBotMessages.scrollHeight;
    index += 1;
    if (index <= text.length) {
      window.setTimeout(tick, speedMs);
    } else {
      message.classList.remove("is-typing");
    }
  };
  tick();
}

function addUserMessage(text) {
  if (!aiBotMessages) return;
  conversationState.userHasInteracted = true;
  const message = document.createElement("div");
  message.className = "ai-bot-message user";
  message.textContent = text;
  aiBotMessages.appendChild(message);
  aiBotMessages.scrollTop = aiBotMessages.scrollHeight;
}

function ensureQuickFaqs() {
  if (!aiBotPanelRoot || !aiBotForm) return;
  if (aiBotQuickFaqs) return;
  aiBotQuickFaqs = document.createElement("div");
  aiBotQuickFaqs.className = "ai-bot-quick";
  aiBotPanelRoot.insertBefore(aiBotQuickFaqs, aiBotForm);
}

function normalizeQuestion(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[?!.:,]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const PREPARED_FAQ_ALIASES = {
  "как с вами связаться": "Как связаться?",
  "куда писать": "Как связаться?",
  "сколько по срокам": "Сколько длится проект?",
  "что входит в ведение": "Что входит в ведение аккаунта?",
  "что входит в смм": "Что входит в SMM?",
  "что входит в smm": "Что входит в SMM?",
  "что входит в визуал": "Что входит в создание визуала?",
  "что входит в брендинг": "Что входит в брендинг?",
  "показать кейсы": "Где посмотреть кейсы?",
  "какие кейсы": "Где посмотреть кейсы?",
  "сколько стоит визуал": "Сколько стоит?",
  "сколько стоит презентация": "Сколько стоит?",
  "сколько стоит smm": "Сколько стоит?",
  "сколько стоит смм": "Сколько стоит?",
  "сколько стоит брендинг": "Сколько стоит?",
  "сколько стоит ведение": "Сколько стоит?",
  "сколько стоит аккаунт": "Сколько стоит?",
  "прайс чек лист": "Делаете прайсы и чек-листы?",
  "прайсы и чек листы": "Делаете прайсы и чек-листы?",
  "разовый заказ": "Можно заказать разово?",
  "разово": "Можно заказать разово?",
  "какие ниши": "С какими нишами вы работаете?",
  "опыт обучение": "Есть ли опыт и обучение?",
  "сертификаты": "Есть ли опыт и обучение?",
  "что входит в презентацию": "Что входит в презентацию?",
  "стоимость": "Сколько стоит?",
  "цена": "Сколько стоит?",
  "бюджет": "Сколько стоит?",
  "материалы под ключ": "Делаете прайсы и чек-листы?"
};

function getPreparedFaqEntry(text) {
  const normalized = normalizeQuestion(text);
  if (!normalized) return null;

  const aliasQuestion = PREPARED_FAQ_ALIASES[normalized];
  if (aliasQuestion) {
    const aliasEntry = PREPARED_FAQ.find((item) => item.question === aliasQuestion);
    if (aliasEntry) return aliasEntry;
  }

  const exact = PREPARED_FAQ.find((item) => normalizeQuestion(item.question) === normalized);
  if (exact) return exact;

  return (
    PREPARED_FAQ.find((item) => {
      const question = normalizeQuestion(item.question);
      return normalized.includes(question) || question.includes(normalized);
    }) || null
  );
}

function getPreparedFaqAnswer(text, settings = getAiBotSettings()) {
  const entry = getPreparedFaqEntry(text);
  if (!entry) return null;
  return {
    answer: applyMoodAndMode(entry.answer, settings),
    followUp: entry.followUp || DEFAULT_QUICK_FAQ_QUESTIONS
  };
}

function askFromQuickButton(question) {
  if (!question) return;

  addUserMessage(question);

  const prepared = getPreparedFaqAnswer(question);
  if (prepared) {
    addBotMessage(prepared.answer);
    renderQuickFaqs(prepared.followUp);
    return;
  }

  addBotMessage(keywordAnswer(question));
}

function renderQuickFaqs(extraOptions = []) {
  ensureQuickFaqs();
  if (!aiBotQuickFaqs) return;
  const hasCustomOptions = Array.isArray(extraOptions) && extraOptions.length > 0;
  const options = hasCustomOptions ? extraOptions.slice(0, 10) : DEFAULT_QUICK_FAQ_QUESTIONS;
  aiBotQuickFaqs.innerHTML =
    `<p class="ai-bot-quick-title">Частые вопросы</p>` +
    options
      .map((text, idx) => `<button type="button" class="ai-bot-quick-btn" data-quick-question="${idx}">${text}</button>`)
      .join("");
  aiBotQuickFaqs.querySelectorAll("[data-quick-question]").forEach((button, idx) => {
    button.addEventListener("click", () => askFromQuickButton(options[idx]));
  });
}

function extractServices() {
  if (window.CasesStore) {
    const fromCases = window.CasesStore.getCasesData().map((item) => item.title).filter(Boolean);
    if (fromCases.length) return fromCases;
  }
  return SITE_SERVICES.map((service) => service.title);
}

function getServiceCatalogList() {
  const fromSite = extractServices();
  return fromSite.length ? fromSite : SITE_SERVICES.map((service) => service.title);
}

function findServiceEntry(text) {
  const value = text.toLowerCase();
  return (
    SITE_SERVICES.find(
      (service) =>
        value.includes(service.title.toLowerCase()) ||
        value.includes(service.shortTitle.toLowerCase())
    ) || null
  );
}

function extractCases() {
  if (window.CasesStore) {
    const dynamicCases = window.CasesStore.getCasesData().map((item) => item.title);
    if (dynamicCases.length) return dynamicCases;
  }
  const cards = Array.from(document.querySelectorAll("#cases .case h3"));
  return cards.map((item) => item.textContent?.trim()).filter(Boolean);
}

function getSiteContext() {
  return {
    services: extractServices(),
    cases: extractCases()
  };
}

function getContactLinks() {
  const links = Array.from(document.querySelectorAll("#contact .contact-action, #contact .contact-links a"));
  const map = {
    instagram: "",
    telegram: ""
  };
  links.forEach((link) => {
    const href = String(link.getAttribute("href") || "");
    if (href.includes("instagram.com")) map.instagram = href;
    if (href.includes("t.me")) map.telegram = href;
  });
  return map;
}

function findServiceInText(text, services) {
  const value = text.toLowerCase();
  const fromCatalog = findServiceEntry(text);
  if (fromCatalog && services.includes(fromCatalog.title)) return fromCatalog.title;

  const exact = services.find((service) => value.includes(service.toLowerCase()));
  if (exact) return exact;

  const synonyms = [
    { match: /презент|слайд|pitch|питч/, service: "Презентации" },
    { match: /бренд|ребренд|айдентик/, service: "Брендинг/Ребрендинг" },
    { match: /смм|smm|соцсет/, service: "СММ" },
    { match: /аккаунт|ведение/, service: "Ведение аккаунта под ключ" },
    { match: /визуал|лента|сторис|обложк/, service: "Создание визуала" },
    { match: /прайс|чек|рекламн|инфограф/, service: "Дизайн прайсов, чек-листов и рекламных постов" }
  ];

  const hit = synonyms.find((item) => item.match.test(value));
  if (hit && services.includes(hit.service)) return hit.service;
  return null;
}

function isPriceQuestion(text) {
  const value = text.toLowerCase();
  if (/сколько длится|сколько по срокам|сколько времени/.test(value)) return false;
  if (/делаете прайс|прайс.*чек|чек.*прайс|оформля.*прайс/.test(value)) return false;
  return /стоим|цен[аы]|бюджет|сколько стоит|по чем|сколько это стоит|сколько будет/.test(value);
}

function detectPresentationSize(text) {
  const value = text.toLowerCase();
  if (/маленьк|small|до 10|10 слайд/.test(value)) return PRESENTATION_SIZE_OPTIONS[0];
  if (/средн|medium|11-20|20 слайд/.test(value)) return PRESENTATION_SIZE_OPTIONS[1];
  if (/больш|large|21-35|35 слайд/.test(value)) return PRESENTATION_SIZE_OPTIONS[2];
  return null;
}

function isReadyToBuy(text) {
  const value = text.toLowerCase();
  return /давай|давайте|перейд(е|ё)м к брифу|готов|хочу заказать|оформим|беру|стартуем|начинаем/.test(value);
}

function detectNiche(text) {
  const value = text.toLowerCase();
  if (/\bit\b|айти|saas|сервис|приложен|разработк|технолог/.test(value)) return "it";
  if (/школ|обучен|курс|онлайн-курс|образован/.test(value)) return "education";
  if (/мед|клиник|врач|здоров|косметолог/.test(value)) return "medical";
  if (/эксперт|блог|личн(ый|ого) бренд/.test(value)) return "expert";
  return null;
}

function classifyIntent(text) {
  const value = text.toLowerCase();
  const checks = [
    { intent: "presentation", score: /презентац|pitch|питч|слайды/.test(value) ? 3 : 0 },
    { intent: "price", score: isPriceQuestion(text) ? 3 : 0 },
    { intent: "deadline", score: /срок|когда|дедлайн|быстро|срочно/.test(value) ? 3 : 0 },
    { intent: "branding", score: /бренд|айдентик|ребренд|фирменн/.test(value) ? 3 : 0 },
    { intent: "visual", score: /визуал|лента|сторис|обложк|шаблон/.test(value) ? 3 : 0 },
    { intent: "materials", score: /прайс|чек|рекламн|инфограф|материал/.test(value) ? 3 : 0 },
    { intent: "account", score: /аккаунт под ключ|ведение аккаунт|публикац/.test(value) ? 3 : 0 },
    { intent: "smm", score: /smm|смм|контент-план|контент план/.test(value) ? 3 : 0 },
    { intent: "cases", score: /кейс|пример|портфол|работы/.test(value) ? 3 : 0 },
    { intent: "contact", score: /связ|контакт|написать|куда писать/.test(value) ? 3 : 0 },
    { intent: "services", score: /услуг|что дел|чем занимает/.test(value) ? 3 : 0 }
  ];
  checks.sort((a, b) => b.score - a.score);
  return checks[0].score > 0 ? checks[0].intent : null;
}

function buildSmartFallback(text) {
  const niche = detectNiche(text) || conversationState.lastNiche;
  if (niche === "it") {
    return "Для IT-задач обычно лучше всего работают: презентации + кейсы + четкий оффер. Напишите цель (продажа, инвестиции или партнерство), и мы сразу предложим структуру.";
  }
  if (niche === "education") {
    return "Для обучения хорошо работает связка: презентация программы, блок с возражениями родителей и понятный оффер. Мы можем сразу предложить структуру.";
  }
  return `${pickRandom(BOT_LIBRARY.fallback)} ${pickRandom(BOT_LIBRARY.clarification)}`;
}

function toggleAiBot(open) {
  if (!aiBotPanel) return;
  const shouldOpen = typeof open === "boolean" ? open : !aiBotPanel.classList.contains("open");
  aiBotPanel.classList.toggle("open", shouldOpen);
  aiBotPanel.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
  if (shouldOpen && aiBotMessages && !aiBotMessages.children.length) {
    renderQuickFaqs();
  }
}

function keywordAnswer(text) {
  const prepared = getPreparedFaqAnswer(text);
  if (prepared) {
    renderQuickFaqs(prepared.followUp);
    return prepared.answer;
  }

  const value = text.toLowerCase();
  const context = getSiteContext();
  const servicesList = getServiceCatalogList();
  const topCases = context.cases.slice(0, 3).join(", ");
  const contacts = getContactLinks();
  const hasIt = /\bit\b|айти|технолог|saas|сервис|приложен|разработк/.test(value);
  const settings = getAiBotSettings();
  const intent = classifyIntent(text) || conversationState.lastIntent;
  const niche = detectNiche(text) || conversationState.lastNiche;
  conversationState.lastIntent = intent;
  conversationState.lastNiche = niche;

  let answer = "";
  const returnToFaq = /вернуться к faq|вернуться к вопросам|назад к вопросам|показать вопросы/.test(value);

  if (returnToFaq) {
    renderQuickFaqs();
    answer = "Вернули быстрые вопросы. Выберите подходящий вариант ниже.";
    return applyMoodAndMode(answer, settings);
  }

  if (isPriceQuestion(text)) {
    const directService = findServiceInText(text, servicesList);
    answer = buildPriceRedirectAnswer(directService || "");
    renderQuickFaqs(["Какие услуги вы предлагаете?", "Как связаться?", "Как начать работу?", "Вернуться к FAQ"]);
    return applyMoodAndMode(answer, settings);
  }

  if (isReadyToBuy(text)) {
    answer = [
      "Отлично, переходим к заказу.",
      "Для оформления напишите в Instagram @buzmakova.visual или в Telegram @ElenaBuzmakovaa.",
      contacts.instagram ? `Instagram: ${contacts.instagram}` : "",
      contacts.telegram ? `Telegram: ${contacts.telegram}` : ""
    ]
      .filter(Boolean)
      .join(" ");
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "presentation" && (hasIt || niche === "it")) {
    answer = [
      pickRandom(BOT_LIBRARY.presentationIT),
      pickRandom(BOT_LIBRARY.presentationITStructure),
      "Под ваш стиль мы можем предложить тексты и визуал с акцентом на выгоды для клиента.",
      pickRandom(BOT_LIBRARY.recommendation)
    ].join(" ");
    renderQuickFaqs(["Сколько стоит?", "Сколько длится проект?", "Что нужно для старта?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "presentation") {
    answer = [
      pickRandom(BOT_LIBRARY.presentationGeneral),
      "Мы можем предложить структуру, упаковку смыслов и оформление слайдов в едином стиле, чтобы материал легко воспринимался и продавал.",
      pickRandom(BOT_LIBRARY.recommendation)
    ].join(" ");
    renderQuickFaqs(["Что входит в презентацию?", "Сколько стоит?", "Что нужно для старта?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "branding") {
    answer = `${pickRandom(BOT_LIBRARY.branding)} ${CONTACT_HINT}`;
    renderQuickFaqs(["Сколько стоит?", "Что входит в брендинг?", "Сколько длится проект?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "visual") {
    answer = `${pickRandom(BOT_LIBRARY.visual)} ${CONTACT_HINT}`;
    renderQuickFaqs(["Сколько стоит?", "Что входит в создание визуала?", "Что входит в SMM?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "materials") {
    answer = `${pickRandom(BOT_LIBRARY.materials)} ${CONTACT_HINT}`;
    renderQuickFaqs(["Делаете прайсы и чек-листы?", "Сколько стоит?", "Какие услуги вы предлагаете?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "account") {
    answer = `${pickRandom(BOT_LIBRARY.account)} ${CONTACT_HINT}`;
    renderQuickFaqs(["Сколько стоит?", "Что входит в ведение аккаунта?", "Что входит в SMM?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "smm") {
    answer = `${pickRandom(BOT_LIBRARY.smm)} ${CONTACT_HINT}`;
    renderQuickFaqs(["Сколько стоит?", "Что входит в SMM?", "Что входит в ведение аккаунта?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "cases") {
    answer = `${pickRandom(BOT_LIBRARY.cases)} ${topCases ? `Сейчас особенно рекомендую: ${topCases}.` : ""}`;
    renderQuickFaqs(["Какие услуги вы предлагаете?", "Сколько стоит?", "Как начать работу?", "Вернуться к FAQ"]);
    return applyMoodAndMode(answer, settings);
  }

  if (intent === "deadline") {
    answer = pickRandom(BOT_LIBRARY.deadline);
    renderQuickFaqs(["Что нужно для старта?", "Можно ли срочно?", "Сколько стоит?", "Как связаться?"]);
    return applyMoodAndMode(answer, settings);
  }
  if (intent === "services") {
    answer = `${pickRandom(BOT_LIBRARY.services)} ${buildServicesOverviewText()}`;
    renderQuickFaqs(["Сколько стоит?", "Что входит в презентацию?", "Как связаться?", "Как начать работу?"]);
    return applyMoodAndMode(answer, settings);
  }
  if (intent === "contact") {
    answer = [
      pickRandom(BOT_LIBRARY.contact),
      "Для заказа напишите в Instagram @buzmakova.visual или в Telegram @ElenaBuzmakovaa.",
      contacts.instagram ? `Instagram: ${contacts.instagram}` : "",
      contacts.telegram ? `Telegram: ${contacts.telegram}` : ""
    ]
      .filter(Boolean)
      .join(" ");
    renderQuickFaqs(["Сколько стоит?", "Сколько длится проект?", "Что нужно для старта?", "Вернуться к FAQ"]);
    return applyMoodAndMode(answer, settings);
  }
  if (/част(ые|ый) вопрос|faq|вопросы/.test(value)) {
    answer = `${pickRandom(BOT_LIBRARY.faq)} ${pickRandom(BOT_LIBRARY.faq)} ${pickRandom(BOT_LIBRARY.faq)}`;
    renderQuickFaqs();
    return applyMoodAndMode(answer, settings);
  }
  answer = buildSmartFallback(text);
  renderQuickFaqs();
  return applyMoodAndMode(answer, settings);
}

async function askOpenAI(userText) {
  const apiKey = localStorage.getItem(AI_BOT_API_KEY_STORAGE);
  if (!apiKey) return null;
  const settings = getAiBotSettings();

  const context = getSiteContext();
  const servicesDetail = SITE_SERVICES.map((service) => `${service.title}: ${service.summary}`).join(" ");
  const contextMessage = {
    role: "system",
    content: `Контекст сайта buzmakova.visual. Услуги: ${servicesDetail}. Кейсы: ${context.cases.join(", ")}. Не называй цены — стоимость индивидуальна, направляй в Instagram @buzmakova.visual или Telegram @ElenaBuzmakovaa.`
  };
  const runtimeSystemMessage = {
    role: "system",
    content: buildSystemPrompt(settings)
  };
  const temperatureByMood = {
    friendly: 0.55,
    expert: 0.35,
    premium: 0.4
  };

  aiHistory.push({ role: "user", content: userText });
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [runtimeSystemMessage, contextMessage, ...aiHistory.slice(-10)],
      temperature: temperatureByMood[settings.mood] || 0.45
    })
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  const data = await response.json();
  const answer = data?.choices?.[0]?.message?.content?.trim();
  if (!answer) throw new Error("Empty AI response");
  aiHistory.push({ role: "assistant", content: answer });
  return answer;
}

if (aiBotToggle) {
  aiBotToggle.addEventListener("click", () => toggleAiBot());
}

if (aiBotClose) {
  aiBotClose.addEventListener("click", () => toggleAiBot(false));
}

if (aiBotForm) {
  aiBotForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = String(aiBotInput?.value || "").trim();
    if (!text) return;

    addUserMessage(text);
    aiBotInput.value = "";

    const prepared = getPreparedFaqAnswer(text);
    if (prepared) {
      addBotMessage(prepared.answer);
      renderQuickFaqs(prepared.followUp);
      return;
    }

    addBotMessage("Думаю над лучшим вариантом...");

    try {
      const answer = await askOpenAI(text);
      const placeholder = aiBotMessages?.lastElementChild;
      if (placeholder && placeholder.textContent === "Думаю над лучшим вариантом...") {
        placeholder.remove();
      }
      addBotMessage(answer || keywordAnswer(text));
    } catch (error) {
      const placeholder = aiBotMessages?.lastElementChild;
      if (placeholder && placeholder.textContent === "Думаю над лучшим вариантом...") {
        placeholder.remove();
      }
      addBotMessage(keywordAnswer(text));
    }
  });
}

renderQuickFaqs();
