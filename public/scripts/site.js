const menu = document.querySelector(".mobile-menu");
const menuButton = menu.querySelector("summary");

function closeMenu(restoreFocus = false) {
  if (!menu.open) return;
  menu.open = false;
  if (restoreFocus) menuButton.focus();
}

menu.querySelector("nav").addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;
  closeMenu();
  const section = document.querySelector(link.hash);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu(true);
});
document.addEventListener("pointerdown", event => {
  if (!menu.contains(event.target)) closeMenu();
});
window.matchMedia("(min-width: 62.01rem)").addEventListener("change", () => closeMenu());

const form = document.querySelector("#sample-request");
const status = document.querySelector("#delivery-status");
const submitButton = form.querySelector("button[type=submit]");
const sent = document.querySelector("#sent");
const retry = document.querySelector("#retry");

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (submitButton.disabled) return;
  const body = new URLSearchParams(new FormData(form));
  submitButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  status.replaceChildren();
  try {
    const response = await fetch(form.action, {
      method: "POST", headers: { Accept: "application/json" }, body,
      signal: AbortSignal.timeout(20000)
    });
    const receipt = await response.json();
    if (!response.ok || receipt.accepted !== true) {
      throw new Error("not accepted");
    }
    form.reset();
    status.replaceChildren(sent.content.cloneNode(true));
  } catch {
    status.append(retry.content.cloneNode(true));
  } finally {
    submitButton.disabled = false;
    form.removeAttribute("aria-busy");
    status.focus({ preventScroll: true });
  }
});
