(function initHeroAnimationModule(global) {
  let heroAnimationControl = null;

  function initHeroTitleAnimation() {
    if (!global.anime) return;

    const heroTitle = document.querySelector("#hero-title");
    if (!heroTitle) return;

    if (global.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (heroAnimationControl) {
      try {
        if (typeof heroAnimationControl.pause === "function") heroAnimationControl.pause();
        if (typeof heroAnimationControl.cancel === "function") heroAnimationControl.cancel();
      } catch (_error) {
        /* ignore */
      }
      heroAnimationControl = null;
    }

    const plainHtml = heroTitle.dataset.plainHtml;
    if (plainHtml) {
      heroTitle.innerHTML = plainHtml;
    }

    const animate = global.anime.animate;
    const splitText = global.anime.splitText;
    const stagger = global.anime.stagger;

    if (typeof splitText !== "function" || typeof animate !== "function") return;

    const splitResult = splitText("#hero-title", {
      lines: { wrap: "clip" }
    });

    if (!splitResult || typeof splitResult.addEffect !== "function") return;

    heroAnimationControl = splitResult.addEffect(function (split) {
      return animate(split.lines, {
        y: [
          { to: ["100%", "0%"] },
          { to: "-100%", delay: 750, ease: "in(3)" }
        ],
        duration: 750,
        ease: "out(3)",
        delay: stagger(200),
        loop: true,
        loopDelay: 500
      });
    });
  }

  global.initHeroTitleAnimation = initHeroTitleAnimation;
})(typeof window !== "undefined" ? window : globalThis);
