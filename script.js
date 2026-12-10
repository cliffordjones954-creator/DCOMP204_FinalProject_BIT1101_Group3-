const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const jobCards = [...document.querySelectorAll(".job-card")];
const filterStatus = document.querySelector("#filter-status");

function filterJobs(category) {
  const showingAll = category === "all";

  jobCards.forEach((card) => {
    card.hidden = !showingAll && card.dataset.category !== category;
  });

  if (showingAll) {
    filterStatus.textContent = "";
  } else {
    const label = category.replace("-", " ");
    filterStatus.textContent = `Showing ${label} opportunities`;
  }

  document.querySelector("#opportunities").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

document.querySelectorAll(".type-card").forEach((button) => {
  button.addEventListener("click", () => filterJobs(button.dataset.filter));
});

document.querySelector("#view-all").addEventListener("click", () => {
  filterJobs("all");
});

const dialog = document.querySelector("#job-dialog");
const dialogTitle = document.querySelector("#dialog-title");

document.querySelectorAll(".details-link").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.job;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  dialog.close();
});

document.querySelector(".dialog-ok").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});