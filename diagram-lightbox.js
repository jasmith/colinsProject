(() => {
  const diagramLinks = Array.from(document.querySelectorAll("[data-diagram-lightbox]"));
  if (!diagramLinks.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "diagram-lightbox";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "diagram-lightbox__close";
  closeButton.textContent = "Close";

  const fullImage = document.createElement("img");
  fullImage.className = "diagram-lightbox__image";
  fullImage.alt = "";

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const insideDialog =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!insideDialog) dialog.close();
  });

  dialog.append(closeButton, fullImage);
  document.body.appendChild(dialog);

  diagramLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const href = link.getAttribute("href");
      const image = link.querySelector("img");
      if (!href || !image) return;
      fullImage.src = href;
      fullImage.alt = image.alt || "Expanded diagram";
      dialog.showModal();
    });
  });
})();
