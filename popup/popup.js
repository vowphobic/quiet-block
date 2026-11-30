const toggle = document.getElementById("toggle");
const countEl = document.getElementById("count");
const statusEl = document.getElementById("status");

chrome.runtime.sendMessage({ type: "getStatus" }, (res) => {
  if (res) {
    toggle.checked = res.enabled;
    countEl.textContent = res.blockedCount.toLocaleString();
    updateStatusText(res.enabled);
  }
});

toggle.addEventListener("change", () => {
  chrome.runtime.sendMessage({ type: "toggle" }, (res) => {
    if (res) updateStatusText(res.enabled);
  });
});

function updateStatusText(enabled) {
  statusEl.textContent = enabled ? "Protection active" : "Protection paused";
  statusEl.className = "status " + (enabled ? "active" : "paused");
}
