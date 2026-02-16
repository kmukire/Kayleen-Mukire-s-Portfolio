const descriptionLinks = document.querySelectorAll(".description-link");

descriptionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const destination = link.getAttribute("href");

    if (!destination || destination === "#") {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    window.open(destination, "_blank", "noopener,noreferrer");
  });
});
