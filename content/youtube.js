(function () {
  "use strict";

  const SKIP_SELECTORS = [
    ".ytp-skip-ad-button",
    ".ytp-ad-skip-button",
    ".ytp-ad-skip-button-modern",
    'button[class*="skip"]',
    ".ytp-skip-ad",
    'button[id="skip-button:"]',
    ".ytp-ad-skip-button-slot",
  ];

  const AD_OVERLAY_SELECTORS = [
    ".ytp-ad-overlay-container",
    ".ytp-ad-overlay-slot",
    ".ytp-ad-text-overlay",
    ".ytp-ad-image-overlay",
    'div[id="player-ads"]',
    'div[id="panels"]  ytd-ads-engagement-panel-content-renderer',
    "ytd-promoted-sparkles-web-renderer",
    "ytd-display-ad-renderer",
    "ytd-promoted-video-renderer",
    "ytd-compact-promoted-video-renderer",
    "ytd-banner-promo-renderer",
    "ytd-video-masthead-ad-v3-renderer",
    "ytd-primetime-promo-renderer",
    "ytd-ad-slot-renderer",
    "ytd-in-feed-ad-layout-renderer",
    "ytd-rich-item-renderer:has(ytd-ad-slot-renderer)",
    "#masthead-ad",
    'div[class*="ytd-merch"]',
    "tp-yt-paper-dialog:has(.ytd-enforcement-message-view-model)",
  ];

  function trySkipAd() {
    for (const sel of SKIP_SELECTORS) {
      const btn = document.querySelector(sel);
      if (btn && btn.offsetParent !== null) {
        btn.click();
        return true;
      }
    }
    return false;
  }

  function hideOverlays() {
    for (const sel of AD_OVERLAY_SELECTORS) {
      try {
        document.querySelectorAll(sel).forEach((el) => {
          if (el.style.display !== "none") {
            el.style.setProperty("display", "none", "important");
          }
        });
      } catch (_) {}
    }
  }

  function handleVideoAd() {
    const player = document.querySelector(".html5-video-player");
    if (!player) return;

    const isAdPlaying =
      player.classList.contains("ad-showing") ||
      player.classList.contains("ad-interrupting");

    if (!isAdPlaying) return;

    if (trySkipAd()) return;

    const video = player.querySelector("video");
    if (video && video.duration && isFinite(video.duration)) {
      video.muted = true;
      video.playbackRate = 16;
      video.currentTime = video.duration - 0.1;
    }
  }

  function dismissDialogs() {
    const confirmDialogs = document.querySelectorAll(
      'tp-yt-paper-dialog:has(yt-formatted-string[id="message"])'
    );
    confirmDialogs.forEach((dialog) => {
      const text = dialog.textContent || "";
      if (text.includes("ad blocker") || text.includes("Ad blockers")) {
        const dismissBtn = dialog.querySelector(
          "#dismiss-button, .yt-spec-button-shape-next--filled"
        );
        if (dismissBtn) dismissBtn.click();
      }
    });
  }

  function cleanupSidebar() {
    const sidebarAds = document.querySelectorAll(
      'ytd-compact-promoted-video-renderer, ytd-promoted-sparkles-web-renderer, ytd-display-ad-renderer, ytd-ad-slot-renderer, ytd-rich-item-renderer:has(ytd-ad-slot-renderer), ytd-in-feed-ad-layout-renderer'
    );
    sidebarAds.forEach((ad) => {
      ad.style.setProperty("display", "none", "important");
    });
  }

  const observer = new MutationObserver(() => {
    handleVideoAd();
    hideOverlays();
    cleanupSidebar();
    dismissDialogs();
  });

  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"],
  });

  setInterval(() => {
    handleVideoAd();
    hideOverlays();
    dismissDialogs();
  }, 500);
})();
