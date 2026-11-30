chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ enabled: true, blockedCount: 0 });
});

try {
  if (chrome.declarativeNetRequest.onRuleMatchedDebug) {
    chrome.declarativeNetRequest.onRuleMatchedDebug.addListener(() => {
      chrome.storage.local.get(["blockedCount"], (data) => {
        chrome.storage.local.set({ blockedCount: (data.blockedCount || 0) + 1 });
      });
    });
  }
} catch (_) {}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "getStatus") {
    chrome.storage.local.get(["enabled", "blockedCount"], (data) => {
      sendResponse({
        enabled: data.enabled !== false,
        blockedCount: data.blockedCount || 0,
      });
    });
    return true;
  }

  if (msg.type === "toggle") {
    chrome.storage.local.get(["enabled"], (data) => {
      const newState = !data.enabled;
      chrome.storage.local.set({ enabled: newState });

      chrome.declarativeNetRequest.updateEnabledRulesets({
        enableRulesetIds: newState ? ["ad_rules"] : [],
        disableRulesetIds: newState ? [] : ["ad_rules"],
      });

      sendResponse({ enabled: newState });
    });
    return true;
  }

  if (msg.type === "resetCount") {
    chrome.storage.local.set({ blockedCount: 0 });
    sendResponse({ ok: true });
    return true;
  }
});
