const menuToggle = document.querySelector(".menu-toggle");
const mainMenu = document.querySelector("#main-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainMenu.classList.toggle("is-open", !isOpen);
});

mainMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const filterButtons = document.querySelectorAll(".filter-tab");
const locationFilter = document.querySelector("#location-filter");
const searchInput = document.querySelector("#job-search");
const sortSelect = document.querySelector("#sort-jobs"); // optional, may be null
const jobList = document.querySelector("#job-list");
const jobCards = [...document.querySelectorAll(".job-card")];
const emptyState = document.querySelector("#empty-state");
const resultsMessage = document.querySelector("#results-message");

let activeCategory = "all";

// Only search the title and company, not the whole card text
function getSearchText(card) {
  const title = card.querySelector("h3").textContent;
  const company = card.querySelector(".details-button").dataset.job || "";
  const logoAlt = card.querySelector(".company-logo").alt || "";
  return `${title} ${company} ${logoAlt}`.toLowerCase();
}

function updateJobs() {
  const selectedLocation = locationFilter.value;
  const searchTerm = searchInput.value.trim().toLowerCase();
  const sortBy = sortSelect ? sortSelect.value : "";

  const visibleCards = jobCards.filter((card) => {
    const categoryMatches =
      activeCategory === "all" || card.dataset.category === activeCategory;
    const locationMatches =
      selectedLocation === "all" || card.dataset.location === selectedLocation;
    const textMatches = getSearchText(card).includes(searchTerm);

    return categoryMatches && locationMatches && textMatches;
  });

  if (sortBy === "deadline") {
    visibleCards.sort((a, b) => a.dataset.date.localeCompare(b.dataset.date));
  } else if (sortBy === "title") {
    visibleCards.sort((a, b) =>
      a.querySelector("h3").textContent.localeCompare(
        b.querySelector("h3").textContent
      )
    );
  }

  jobCards.forEach((card) => {
    card.hidden = true;
  });

  visibleCards.forEach((card) => {
    card.hidden = false;
    jobList.appendChild(card);
  });

  emptyState.hidden = visibleCards.length !== 0;
  resultsMessage.textContent =
    visibleCards.length === 1
      ? "1 opportunity found"
      : `${visibleCards.length} opportunities found`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    updateJobs();
  });
});

locationFilter.addEventListener("change", updateJobs);
searchInput.addEventListener("input", updateJobs);
if (sortSelect) sortSelect.addEventListener("change", updateJobs);

const jobDialog = document.querySelector("#job-dialog");
const dialogTitle = document.querySelector("#dialog-title");

document.querySelectorAll(".details-button").forEach((button) => {
  // Cards that already link to a details page don't need the popup
  if (button.querySelector("a")) return;

  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.job;
    jobDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => jobDialog.close());
document.querySelector(".dialog-ok").addEventListener("click", () => jobDialog.close());

jobDialog.addEventListener("click", (event) => {
  if (event.target === jobDialog) jobDialog.close();
});

updateJobs();