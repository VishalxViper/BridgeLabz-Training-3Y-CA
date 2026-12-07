// Q5: Image Gallery with Modal Preview
if (typeof document !== "undefined") {
  const galleryGrid = document.getElementById("galleryGrid");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalImage = document.getElementById("modalImage");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function openModal(src, alt) {
    modalImage.src = src;
    modalImage.alt = alt;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  galleryGrid.addEventListener("click", (event) => {
    const clickedImg = event.target.closest("img");
    if (!clickedImg) return;
    openModal(clickedImg.src, clickedImg.alt);
  });

  // Prevent clicks inside modal box from bubbling up to modalBackdrop
  modalContent.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  closeModalBtn.addEventListener("click", closeModal);

  // Clicking outside the modal content closes the modal
  modalBackdrop.addEventListener("click", closeModal);
} else {
  console.log("Open q05-image-gallery-modal/index.html in a browser to preview images in modal.");
}
