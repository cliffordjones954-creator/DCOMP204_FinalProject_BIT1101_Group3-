const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-shell")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    }
  });
}

const applyButton = document.querySelector("#apply-button");
const applyDialog = document.querySelector("#apply-dialog");
const closeDialogButton = document.querySelector(".dialog-close");
const dialogOkButton = document.querySelector(".dialog-ok");

if (applyButton && applyDialog) {
  applyButton.addEventListener("click", () => {
    applyDialog.showModal();
  });

  closeDialogButton?.addEventListener("click", () => {
    applyDialog.close();
  });

  dialogOkButton?.addEventListener("click", () => {
    applyDialog.close();
  });

  applyDialog.addEventListener("click", (event) => {
    if (event.target === applyDialog) {
      applyDialog.close();
    }
  });
}