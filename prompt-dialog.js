const promptAcorn = document.querySelector("#open-site-prompt");
const promptDialog = document.querySelector("#site-prompt");
const promptText = document.querySelector("#prompt-text");
const promptCopyStatus = document.querySelector("#prompt-copy-status");

promptText.textContent = siteDesignPrompt;

promptAcorn.addEventListener("click", () => {
  promptCopyStatus.textContent = "";
  promptDialog.showModal();
});
promptDialog.addEventListener("close", () => promptAcorn.focus());

promptDialog.addEventListener("click", (event) => {
  if (event.target !== promptDialog) return;
  const bounds = promptDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    promptDialog.close();
  }
});

document.querySelector("#copy-site-prompt").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(siteDesignPrompt);
    promptCopyStatus.textContent = "Prompt copied.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(promptText);
    promptText.focus();
    selection.removeAllRanges();
    selection.addRange(range);
    promptCopyStatus.textContent = "Prompt selected. Use your device’s Copy command.";
  }
});
