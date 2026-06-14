(function initApiStore(global) {
  let enabled = false;
  let casesSnapshot = null;
  let siteContentSnapshot = null;
  let initPromise = null;

  function finalize() {
    global.dispatchEvent(new CustomEvent("apistore:ready", { detail: { enabled } }));
    return { enabled, casesSnapshot, siteContentSnapshot };
  }

  async function fetchJson(url, options) {
    const response = await fetch(url, {
      cache: "no-store",
      headers: { Accept: "application/json", ...(options?.headers || {}) },
      ...options
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }
    return response.json();
  }

  async function init() {
    try {
      const health = await fetchJson("/api/health");
      if (!health?.ok) return finalize();

      const [cases, siteContent] = await Promise.all([
        fetchJson("/api/cases"),
        fetchJson("/api/site-content")
      ]);

      if (Array.isArray(cases)) {
        casesSnapshot = cases;
      }
      if (siteContent && typeof siteContent === "object") {
        siteContentSnapshot = siteContent;
      }

      enabled = Boolean(casesSnapshot && siteContentSnapshot);
    } catch (_error) {
      enabled = false;
    }
    return finalize();
  }

  async function saveCases(cases) {
    if (!enabled) return false;
    const saved = await fetchJson("/api/cases", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cases)
    });
    if (Array.isArray(cases)) casesSnapshot = cases;
    return Boolean(saved?.ok);
  }

  async function resetCases() {
    if (!enabled) return null;
    const result = await fetchJson("/api/cases/reset", { method: "POST" });
    if (Array.isArray(result.cases)) casesSnapshot = result.cases;
    return casesSnapshot;
  }

  async function saveSiteContent(content) {
    if (!enabled) return false;
    const saved = await fetchJson("/api/site-content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content)
    });
    if (content) siteContentSnapshot = content;
    return Boolean(saved?.ok);
  }

  async function resetSiteContent() {
    if (!enabled) return null;
    const result = await fetchJson("/api/site-content/reset", { method: "POST" });
    if (result.content) siteContentSnapshot = result.content;
    return siteContentSnapshot;
  }

  function isEnabled() {
    return enabled;
  }

  function getCasesSnapshot() {
    return casesSnapshot;
  }

  function getSiteContentSnapshot() {
    return siteContentSnapshot;
  }

  function setCasesSnapshot(cases) {
    casesSnapshot = cases;
  }

  function setSiteContentSnapshot(content) {
    siteContentSnapshot = content;
  }

  initPromise = init();

  global.ApiStore = {
    init,
    initPromise,
    isEnabled,
    getCasesSnapshot,
    getSiteContentSnapshot,
    setCasesSnapshot,
    setSiteContentSnapshot,
    saveCases,
    resetCases,
    saveSiteContent,
    resetSiteContent
  };
})(typeof window !== "undefined" ? window : globalThis);
