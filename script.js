const backgroundImages = Array.from(document.querySelectorAll(".background-image"));
const newsletterDialog = document.querySelector("#newsletter-dialog");
const openNewsletterButton = document.querySelector("[data-open-newsletter]");
const emailInput = document.querySelector("#email");
const consentCheckbox = document.querySelector('[name="consent"]');
const previousImageButton = document.querySelector("[data-prev-image]");
const nextImageButton = document.querySelector("[data-next-image]");
const imageDots = Array.from(document.querySelectorAll("[data-image-dot]"));
const landingPage = document.querySelector(".landing-page");
const countdownOverlay = document.querySelector("[data-countdown-overlay]");
const unlockDateElement = document.querySelector("[data-unlock-date]");
const remainingTimeElement = document.querySelector("[data-remaining-time]");
const countdownDaysElement = document.querySelector("[data-countdown-days]");
const countdownHoursElement = document.querySelector("[data-countdown-hours]");
const countdownMinutesElement = document.querySelector("[data-countdown-minutes]");
const countdownSecondsElement = document.querySelector("[data-countdown-seconds]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const countdownUnlockAt = new Date("2026-05-20T08:00:00Z");
let activeImageIndex = 0;
let imageIntervalId = null;
let countdownIntervalId = null;

function unlockPage() {
  document.body.classList.remove("is-locked");

  if (landingPage) {
    landingPage.inert = false;
    landingPage.removeAttribute("aria-hidden");
  }

  if (countdownOverlay) {
    countdownOverlay.remove();
  }
}

function formatCountdownPart(value, singular, plural) {
  return `${value} ${value === 1 ? singular : plural}`;
}

function updateCountdown() {
  if (!countdownOverlay || !remainingTimeElement) {
    return;
  }

  const remaining = countdownUnlockAt.getTime() - Date.now();

  if (remaining <= 0) {
    unlockPage();

    if (countdownIntervalId) {
      window.clearInterval(countdownIntervalId);
      countdownIntervalId = null;
    }

    return;
  }

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((remaining / (1000 * 60)) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);

  if (countdownDaysElement) {
    countdownDaysElement.textContent = String(days);
  }

  if (countdownHoursElement) {
    countdownHoursElement.textContent = String(hours).padStart(2, "0");
  }

  if (countdownMinutesElement) {
    countdownMinutesElement.textContent = String(minutes).padStart(2, "0");
  }

  if (countdownSecondsElement) {
    countdownSecondsElement.textContent = String(seconds).padStart(2, "0");
  }

  remainingTimeElement.textContent = [
    formatCountdownPart(days, "Tag", "Tage"),
    formatCountdownPart(hours, "Std.", "Std."),
    formatCountdownPart(minutes, "Min.", "Min."),
    formatCountdownPart(seconds, "Sek.", "Sek."),
  ].join(", ");
}

if (unlockDateElement) {
  unlockDateElement.setAttribute("datetime", countdownUnlockAt.toISOString());
  unlockDateElement.textContent = countdownUnlockAt.toLocaleString("de-DE", {
    dateStyle: "full",
    timeStyle: "short",
  });
}

if (countdownOverlay && remainingTimeElement) {
  updateCountdown();
  countdownIntervalId = window.setInterval(updateCountdown, 1000);
}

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
    if (document.body.classList.contains("is-locked")) {
      return;
    }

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
