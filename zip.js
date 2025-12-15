function downloadZip(full, answers) {
  const zip = new JSZip();

  zip.file("README.md", "Exported ChatGPT Conversation");
  zip.file("full_chat.md", full);
  zip.file("answers_only.md", answers);

  zip.generateAsync({ type: "blob" }).then(blob => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chat-docs.zip";
    a.click();
  });
}
