(function () {
  "use strict";

  const AD_SELECTORS = [
    '[data-uia="ad-overlay"]',
    '[data-uia="ad-banner"]',
    '[class*="ad-break"]',
    '[class*="AdBreak"]',
    '[class*="ad-container"]',
    '[class*="interstitial"]',
    '[data-uia="interstitial-container"]',
    '[class*="billboard-ad"]',
    ".watch-video--ad-break-container",
    '[data-uia="ad-countdown"]',
    '[class*="ad-countdown"]',
    '[class*="AdContainer"]',
    '[class*="adBreak"]',
  ];

  function hideAdElements() {
    for (const sel of AD_SELECTORS) {
      try {
        document.querySelectorAll(sel).forEach((el) => {
          if (el.style.display !== "none") {
            el.style.setProperty("display", "none", "important");
          }
        });
      } catch (_) {}
    }
  }

  function skipAdBreak() {
    const video = document.querySelector("video");
    if (!video) return;

    const adIndicators = document.querySelectorAll(
      '[data-uia="ad-overlay"], [class*="ad-break"], [class*="AdBreak"], [class*="ad-countdown"], [data-uia="ad-countdown"]'
    );

    if (adIndicators.length > 0) {
      video.muted = true;
      video.playbackRate = 16;

      if (video.duration && isFinite(video.duration)) {
        const remaining = video.duration - video.currentTime;
        if (remaining < 120) {
          video.currentTime = video.duration - 0.1;
        }
      }
    }
  }

  function restoreAfterAd() {
    const video = document.querySelector("video");
    if (!video) return;

    const adIndicators = document.querySelectorAll(
      '[data-uia="ad-overlay"], [class*="ad-break"], [class*="AdBreak"], [class*="ad-countdown"]'
    );

    if (adIndicators.length === 0 && video.muted && video.playbackRate > 1) {
      video.muted = false;
      video.playbackRate = 1;
    }
  }

  const observer = new MutationObserver(() => {
    hideAdElements();
    skipAdBreak();
    restoreAfterAd();
  });

  function init() {
    const target = document.body || document.documentElement;
    if (target) {
      observer.observe(target, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "data-uia"],
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  setInterval(() => {
    hideAdElements();
    skipAdBreak();
    restoreAfterAd();
  }, 500);
})();
