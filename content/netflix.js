(function () {
  "use strict";

  var skipping = false;

  function check() {
    var video = document.querySelector("video");
    if (!video) return;

    var adSpan = document.querySelector('span[class*="mmvz9h"]');
    var hasAd = adSpan !== null;

    if (hasAd) {
      video.muted = true;
      video.style.visibility = "hidden";

      if (video.duration && isFinite(video.duration)) {
        video.currentTime = video.duration;
      }

      video.playbackRate = 16;

      if (!skipping) {
        skipping = true;
      }
    } else if (skipping) {
      video.muted = false;
      video.playbackRate = 1;
      video.style.visibility = "";
      skipping = false;
    }
  }

  setInterval(check, 200);
})();
