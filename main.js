// Minimal progressive enhancement for contact email copy feedback.
document.addEventListener("DOMContentLoaded", () => {
  const contactBtn = document.querySelector("[data-copy-email]");
  if (!contactBtn || !navigator.clipboard) return;

  const email = contactBtn.getAttribute("data-copy-email");
  const label = contactBtn.querySelector("span");
  const originalText = label ? label.textContent : "";

  contactBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(email).then(() => {
      if (!label) return;
      label.textContent = "Copied: " + email;
      window.setTimeout(() => {
        label.textContent = originalText;
      }, 2200);
    }).catch(() => {
      // Fallback to default mailto: behavior if clipboard write is blocked.
    });
  });
});
