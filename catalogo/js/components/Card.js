export function createCard(item, category) {
    const card = document.createElement("article");
    card.className = "movie-card";

    const poster = document.createElement("div");
    poster.className = "movie-poster";

    const posterImage = document.createElement("img");
    posterImage.src = item.image;
    posterImage.alt = `Capa de ${item.title}`;
    posterImage.loading = "lazy";

    const posterOverlay = document.createElement("div");
    posterOverlay.className = "movie-poster__overlay";

    const badgesRow = document.createElement("div");
    badgesRow.className = "movie-card__badges";

    const matchBadge = document.createElement("span");
    matchBadge.className = "card-pill";
    matchBadge.textContent = item.match;
    badgesRow.appendChild(matchBadge);

    if (item.badge) {
        const badge = document.createElement("span");
        badge.className = `badge badge--${item.badge.tone || "red"}`;
        badge.textContent = item.badge.text;
        badgesRow.appendChild(badge);
    }

    const featureButton = document.createElement("button");
    featureButton.type = "button";
    featureButton.className = "card-feature-button";
    featureButton.textContent = "Destacar";
    featureButton.addEventListener("click", () => {
        document.dispatchEvent(new CustomEvent("catalog:feature-item", {
            detail: { item, category }
        }));
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    posterOverlay.appendChild(badgesRow);
    posterOverlay.appendChild(featureButton);
    poster.appendChild(posterImage);
    poster.appendChild(posterOverlay);

    const content = document.createElement("div");
    content.className = "movie-card__content";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const subtitle = document.createElement("p");
    subtitle.className = "movie-subtitle";
    subtitle.textContent = [item.subtitle, ...(item.meta || [])].join(" • ");

    const synopsis = document.createElement("p");
    synopsis.className = "movie-synopsis";
    synopsis.textContent = item.synopsis;

    const tags = document.createElement("div");
    tags.className = "card-tags";
    (item.tags || []).forEach((tagText) => {
        const tag = document.createElement("span");
        tag.textContent = tagText;
        tags.appendChild(tag);
    });

    const meta = document.createElement("div");
    meta.className = "card-meta";

    const metaLeft = document.createElement("div");
    metaLeft.className = "card-meta__left";

    [item.match, category.title].forEach((value) => {
        const pill = document.createElement("span");
        pill.className = "card-pill";
        pill.textContent = value;
        metaLeft.appendChild(pill);
    });

    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "card-toggle";
    toggleButton.textContent = "Mais detalhes";
    toggleButton.setAttribute("aria-expanded", "false");

    meta.appendChild(metaLeft);
    meta.appendChild(toggleButton);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const trailerLink = document.createElement("button");
    trailerLink.type = "button";
    trailerLink.className = "card-link card-link--primary";
    trailerLink.textContent = "Trailer oficial";
    trailerLink.addEventListener("click", () => {
        document.dispatchEvent(new CustomEvent("catalog:open-preview", {
            detail: { item, category }
        }));
    });

    const categoryLink = document.createElement("a");
    categoryLink.className = "card-link card-link--secondary";
    categoryLink.href = `#section-${category.id}`;
    categoryLink.textContent = category.title;

    actions.appendChild(trailerLink);
    actions.appendChild(categoryLink);

    const extra = document.createElement("div");
    extra.className = "card-extra";
    extra.hidden = true;

    const extraText = document.createElement("p");
    extraText.textContent = `${item.title} combina com quem gosta de ${item.tags.join(", ").toLowerCase()}.`;
    extra.appendChild(extraText);

    if (item.progress) {
        const progressLabel = document.createElement("p");
        progressLabel.textContent = `Você já assistiu ${item.progress}% deste título.`;

        const progressShell = document.createElement("div");
        progressShell.className = "progress-shell";

        const progressValue = document.createElement("div");
        progressValue.className = "progress-value";
        progressValue.style.width = `${item.progress}%`;

        progressShell.appendChild(progressValue);
        extra.appendChild(progressLabel);
        extra.appendChild(progressShell);
    }

    toggleButton.addEventListener("click", () => {
        const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
        toggleButton.setAttribute("aria-expanded", String(!isExpanded));
        toggleButton.textContent = isExpanded ? "Mais detalhes" : "Ocultar detalhes";
        extra.hidden = isExpanded;
    });

    content.appendChild(title);
    content.appendChild(subtitle);
    content.appendChild(synopsis);
    content.appendChild(tags);
    content.appendChild(meta);
    content.appendChild(actions);
    content.appendChild(extra);

    card.appendChild(poster);
    card.appendChild(content);

    return card;
}
