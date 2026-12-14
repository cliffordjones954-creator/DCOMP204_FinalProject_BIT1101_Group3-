
// ===============================
// MOBILE NAVIGATION
// ===============================

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navigation.addEventListener("click", (event) => {
    if (
      event.target.closest("a") &&
      window.innerWidth <= 680
    ) {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}


// ===============================
// OPPORTUNITY FORM - EMAILJS
// ===============================

// Paste your three values from emailjs.com here
const PUBLIC_KEY = "EMlmnQYIh6MfSveJ4";
const SERVICE_ID = "service_koq3gle";
const TEMPLATE_ID = "template_xuc34ag";

const form = document.querySelector("#opportunity-form");
const feedback = document.querySelector("#form-feedback");

if (form && feedback) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector(".submit-button");
    const companyName = form.querySelector("#company").value.trim();

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";
    feedback.textContent = "";

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, {
        publicKey: PUBLIC_KEY
      });

      feedback.textContent =
        `Thank you, ${companyName}! Your opportunity has been submitted successfully.`;
      feedback.style.color = "green";
      form.reset();
    } catch (error) {
      console.error(error);
      feedback.textContent =
        "Submission failed: " + (error.text || error.message || "please try again.");
      feedback.style.color = "red";
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML =
        'Submit <i class="bi bi-arrow-right" aria-hidden="true"></i>';
    }
  });
}
