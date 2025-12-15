console.log("🔥 popup.js LOADED");
alert("popup.js loaded");


document.getElementById("export").addEventListener("click", () => {
  chrome.storage.local.get("chatData", result => {
    if (!result.chatData || result.chatData.length === 0) {
      alert("No chat data found. Reload the chat page first.");
      return;
    }

    console.log(" Chat loaded:", result.chatData.length);
    generateDocs(result.chatData);
  });
});

function generateDocs(chat) {
  const fullChat = chat.map(m =>
    m.role === "user"
      ? `## Question\n${m.content}\n`
      : `## Answer\n${m.content}\n`
  ).join("\n");

  downloadZip(fullChat);
}

function downloadZip(fullChat) {
  const zip = new JSZip();

  zip.file("README.md", "Exported ChatGPT conversation");
  zip.file("full_chat.md", fullChat);

  zip.generateAsync({ type: "blob" }).then(blob => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chat-docs.zip";
    a.click();
  });
}

