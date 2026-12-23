// This script enlarges photographs only on pages that contain a lightbox dialog.
const lightbox = document.querySelector(".lightbox");

if (lightbox) {
  const photographs = Array.from(document.querySelectorAll(".photo-open"));
  const enlargedImage = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector(".lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");
  const previousButton = lightbox.querySelector(".lightbox-previous");
  const nextButton = lightbox.querySelector(".lightbox-next");

  let currentIndex = 0;
  let lastTrigger = null;

  // Copy the selected photograph and its caption into the dialog.
  function showPhotograph(index) {
    currentIndex = (index + photographs.length) % photographs.length;

    const button = photographs[currentIndex];
    const image = button.querySelector("img");
    const card = button.closest(".photo-card");
    const cardCaption = card.querySelector("figcaption");

    enlargedImage.src = image.src;
    enlargedImage.alt = image.alt;
    caption.textContent = cardCaption.textContent;
  }

  // Opening a dialog moves keyboard focus into it and keeps a record of the trigger.
  photographs.forEach((button, index) => {
    button.addEventListener("click", () => {
      lastTrigger = button;
      showPhotograph(index);
      lightbox.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => {
    lightbox.close();
  });

  previousButton.addEventListener("click", () => {
    showPhotograph(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showPhotograph(currentIndex + 1);
  });

  // Document-level keyboard controls work while the dialog is open.
  window.addEventListener("keydown", (event) => {
    if (!lightbox.open) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    }

    if (event.key === "ArrowLeft") {
      showPhotograph(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showPhotograph(currentIndex + 1);
    }
  });

  // Returning focus helps keyboard users continue from the photograph they opened.
  lightbox.addEventListener("close", () => {
    if (lastTrigger) {
      lastTrigger.focus();
    }
  });

  // Clicking the dark background outside the dialog also closes it.
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}
