chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "SAVE_CHAT") {
    chrome.storage.local.set({ chatData: msg.chat }, () => {
      console.log("Chat saved from background");
    });
  }
});
