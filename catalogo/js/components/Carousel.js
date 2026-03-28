import { createCard } from "./Card.js";

export function createCarousel(category) {
    const section = document.createElement("section");
    section.className = "slider-section";
    section.id = `section-${category.id}`;

    const header = document.createElement("div");
    header.className = "slider-header";

    const textBlock = document.createElement("div");

    const label = document.createElement("p");
    label.className = "section-label";
    label.textContent = "Seleção curada";

    const title = document.createElement("h2");
    title.className = "slider-title";
    title.textContent = category.title;

    const description = document.createElement("p");
    description.className = "slider-description";
    description.textContent = category.description;

    textBlock.appendChild(label);
    textBlock.appendChild(title);
    textBlock.appendChild(description);

    const controls = document.createElement("div");
    controls.className = "slider-controls";

    const status = document.createElement("span");
    status.className = "slider-status";
    status.textContent = `${category.items.length} títulos`;

    const previousButton = document.createElement("button");
    previousButton.type = "button";
    previousButton.className = "carousel-button";
    previousButton.setAttribute("aria-label", `Ver anteriores em ${category.title}`);
    previousButton.textContent = "←";

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "carousel-button";
    nextButton.setAttribute("aria-label", `Ver próximos em ${category.title}`);
    nextButton.textContent = "→";

    controls.appendChild(status);
    controls.appendChild(previousButton);
    controls.appendChild(nextButton);

    header.appendChild(textBlock);
    header.appendChild(controls);

    const row = document.createElement("div");
    row.className = "movie-row";
    row.tabIndex = 0;

    category.items.forEach((item) => {
        row.appendChild(createCard(item, category));
    });

    function updateButtons() {
        const maxScroll = row.scrollWidth - row.clientWidth;
        previousButton.disabled = row.scrollLeft <= 8;
        nextButton.disabled = maxScroll <= 8 || row.scrollLeft >= maxScroll - 8;
    }

    function scrollRow(direction) {
        const distance = Math.max(row.clientWidth * 0.82, 280);
        row.scrollBy({ left: distance * direction, behavior: "smooth" });
    }

    previousButton.addEventListener("click", () => scrollRow(-1));
    nextButton.addEventListener("click", () => scrollRow(1));
    row.addEventListener("scroll", updateButtons);
    row.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollRow(-1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollRow(1);
        }
    });

    requestAnimationFrame(updateButtons);

    section.appendChild(header);
    section.appendChild(row);
    return section;
}
