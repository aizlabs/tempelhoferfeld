const backgroundImages = Array.from(document.querySelectorAll(".background-image"));
const newsletterDialog = document.querySelector("#newsletter-dialog");
const openNewsletterButton = document.querySelector("[data-open-newsletter]");
const emailInput = document.querySelector("#email");
const consentCheckbox = document.querySelector('[name="consent"]');
const previousImageButton = document.querySelector("[data-prev-image]");
const nextImageButton = document.querySelector("[data-next-image]");
const imageDots = Array.from(document.querySelectorAll("[data-image-dot]"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeImageIndex = 0;
let imageIntervalId = null;

function showBackgroundImage(index) {
  activeImageIndex = (index + backgroundImages.length) % backgroundImages.length;

  backgroundImages.forEach((image, imageIndex) => {
    image.classList.toggle("is-active", imageIndex === activeImageIndex);
  });

  imageDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeImageIndex;
    dot.classList.toggle("is-active", isActive);
    dot.toggleAttribute("aria-current", isActive);
  });
}

function stopBackgroundRotation() {
  if (imageIntervalId) {
    window.clearInterval(imageIntervalId);
    imageIntervalId = null;
  }
}

function startBackgroundRotation() {
  if (reduceMotion.matches || backgroundImages.length < 2) {
    return;
  }

  stopBackgroundRotation();
  imageIntervalId = window.setInterval(() => {
    showBackgroundImage(activeImageIndex + 1);
  }, 5000);
}

if (backgroundImages.length) {
  showBackgroundImage(0);
  startBackgroundRotation();

  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) {
      stopBackgroundRotation();
    } else {
      startBackgroundRotation();
    }
  });
}

if (previousImageButton) {
  previousImageButton.addEventListener("click", () => {
    showBackgroundImage(activeImageIndex - 1);
    startBackgroundRotation();
  });
}

if (nextImageButton) {
  nextImageButton.addEventListener("click", () => {
    showBackgroundImage(activeImageIndex + 1);
    startBackgroundRotation();
  });
}

imageDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showBackgroundImage(Number(dot.dataset.imageDot));
    startBackgroundRotation();
  });
});

if (newsletterDialog && openNewsletterButton) {
  openNewsletterButton.addEventListener("click", () => {
    newsletterDialog.showModal();
  });
}

if (emailInput) {
  function updateEmailValidity() {
    emailInput.setCustomValidity("");

    if (emailInput.validity.valueMissing) {
      emailInput.setCustomValidity("Bitte gib deine E-Mail-Adresse ein.");
    } else if (emailInput.validity.typeMismatch) {
      emailInput.setCustomValidity("Bitte gib eine gültige E-Mail-Adresse ein.");
    }
  }

  emailInput.addEventListener("invalid", updateEmailValidity);
  emailInput.addEventListener("input", updateEmailValidity);
}

if (consentCheckbox) {
  function updateConsentValidity() {
    consentCheckbox.setCustomValidity(
      consentCheckbox.checked
        ? ""
        : "Bitte bestätige, dass du gelegentliche Updates per E-Mail erhalten möchtest."
    );
  }

  consentCheckbox.addEventListener("invalid", updateConsentValidity);
  consentCheckbox.addEventListener("change", updateConsentValidity);
}
