const backgroundImages = Array.from(document.querySelectorAll(".background-image"));
const newsletterDialog = document.querySelector("#newsletter-dialog");
const openNewsletterButton = document.querySelector("[data-open-newsletter]");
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
