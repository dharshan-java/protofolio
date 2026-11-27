const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#primary-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    navMenu.classList.toggle("open", !isExpanded);
  });

  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const formFeedback = document.querySelector("#form-feedback");
  const formFields = {
    name: {
      input: document.querySelector("#name"),
      error: document.querySelector("#name-error"),
      message: "Please enter your name.",
    },
    email: {
      input: document.querySelector("#email"),
      error: document.querySelector("#email-error"),
      message: "Enter a valid email address, such as name@example.com.",
    },
    message: {
      input: document.querySelector("#message"),
      error: document.querySelector("#message-error"),
      message: "Please add a short message.",
    },
  };

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";
    formFeedback.classList.remove("error");

    let firstInvalidField = null;
    let isValid = true;

    Object.entries(formFields).forEach(([name, field]) => {
      const value = field.input.value.trim();
      const fieldIsValid = name === "email" ? isValidEmail(value) : value.length > 0;
      field.input.setAttribute("aria-invalid", String(!fieldIsValid));
      field.error.textContent = fieldIsValid ? "" : field.message;

      if (!fieldIsValid) {
        isValid = false;
        if (!firstInvalidField) firstInvalidField = field.input;
      }
    });

    if (!isValid) {
      formFeedback.textContent = "Please correct the highlighted fields.";
      formFeedback.classList.add("error");
      firstInvalidField.focus();
      return;
    }

    formFeedback.textContent = "Your details look good. This demo does not send or store messages.";
    contactForm.reset();
    Object.values(formFields).forEach((field) => field.input.removeAttribute("aria-invalid"));
  });

  Object.values(formFields).forEach(({ input, error }) => {
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") !== "true") return;
      input.removeAttribute("aria-invalid");
      error.textContent = "";
      formFeedback.textContent = "";
      formFeedback.classList.remove("error");
    });
  });
}
