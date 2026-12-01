(function () {
  "use strict";

  var isEdge = /edg/i.test(navigator.userAgent);
  var skipping = false;

  function parseAdTime(text) {
    if (!text) return 0;
    var parts = text.split(":");
    if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }
    return parseInt(text) || 0;
  }

  function check() {
    var video = document.querySelector("video");
    if (!video) return;

    var adSpan = document.querySelector('span[class*="mmvz9h"]');
    var adTime = adSpan ? parseAdTime(adSpan.textContent) : 0;
    var hasAd = adSpan !== null && adTime > 0;

    if (hasAd) {
      var speed = isEdge ? 3 : 8;

      if (video.paused) {
        video.play();
      }

      if (!skipping) {
        video.muted = true;
        video.playbackRate = speed;
        skipping = true;
      }
    } else if (skipping) {
      video.muted = false;
      video.playbackRate = 1;
      skipping = false;
    }
  }

  setInterval(check, 500);
})();
