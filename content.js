console.log(" content.js START");

function extractMessages() {
  const nodes = document.querySelectorAll('[data-message-author-role]');
  if (nodes.length === 0) return null;

  return Array.from(nodes).map(node => ({
    role: node.getAttribute("data-message-author-role"),
    content: node.innerText.trim()
  })).filter(m => m.content);
}

const observer = new MutationObserver(() => {
  const chat = extractMessages();
  if (chat && chat.length > 0) {
    console.log(" Chat extracted:", chat.length);

    chrome.runtime.sendMessage({
      type: "SAVE_CHAT",
      chat
    });

    observer.disconnect();
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
