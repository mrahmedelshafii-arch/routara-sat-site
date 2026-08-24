const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const toast = document.querySelector(".toast");
const toastClose = document.querySelector("[data-toast-close]");
const showToast = () => {
  if (!toast) return;
  toast.hidden = false;
  window.clearTimeout(window.__routaraToastTimeout);
  window.__routaraToastTimeout = window.setTimeout(() => {
    toast.hidden = true;
  }, 6500);
};

document.querySelectorAll("[data-coming-soon]").forEach((button) => {
  button.addEventListener("click", showToast);
});
toastClose?.addEventListener("click", () => {
  toast.hidden = true;
});

const menuButton = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("#mobile-menu");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  mobileMenu.hidden = open;
});

mobileMenu?.querySelectorAll("a, button").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  });
});
