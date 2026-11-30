(function () {
  "use strict";

  function removePopupOverlays() {
    const overlays = document.querySelectorAll(
      'div[class*="popup"][class*="ad"], div[class*="modal"][class*="ad"], div[class*="interstitial"][class*="ad"]'
    );
    overlays.forEach((el) => {
      el.style.setProperty("display", "none", "important");
    });
  }

  function blockNewTabPopups() {
    const anchors = document.querySelectorAll('a[target="_blank"][rel*="sponsored"]');
    anchors.forEach((a) => {
      a.removeAttribute("href");
      a.style.setProperty("pointer-events", "none", "important");
    });
  }

  function cleanupIframes() {
    document.querySelectorAll("iframe").forEach((iframe) => {
      const src = iframe.src || iframe.getAttribute("data-src") || "";
      const adPatterns = [
        "doubleclick", "googlesyndication", "googleadservices",
        "adservice", "taboola", "outbrain", "popads", "adnxs",
        "criteo", "amazon-adsystem", "serving-sys", "adform",
        "openx.net", "pubmatic", "rubiconproject", "moatads",
        "exoclick", "propellerads", "trafficjunky", "juicyads",
      ];
      if (adPatterns.some((p) => src.includes(p))) {
        iframe.style.setProperty("display", "none", "important");
        iframe.src = "about:blank";
      }
    });
  }

  function restoreScrolling() {
    const body = document.body;
    if (!body) return;
    const style = getComputedStyle(body);
    if (style.overflow === "hidden" || style.overflowY === "hidden") {
      const visibleModals = document.querySelectorAll(
        'div[class*="modal"]:not([style*="display: none"]), div[class*="overlay"]:not([style*="display: none"])'
      );
      const hasRealModal = Array.from(visibleModals).some((m) => {
        const text = (m.className || "").toLowerCase();
        return !text.includes("ad") && !text.includes("cookie") && !text.includes("consent");
      });
      if (!hasRealModal) {
        body.style.setProperty("overflow", "auto", "important");
      }
    }
  }

  const observer = new MutationObserver(() => {
    removePopupOverlays();
    blockNewTabPopups();
    cleanupIframes();
  });

  function init() {
    const target = document.body || document.documentElement;
    if (target) {
      observer.observe(target, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  setInterval(() => {
    removePopupOverlays();
    cleanupIframes();
    restoreScrolling();
  }, 2000);
})();
