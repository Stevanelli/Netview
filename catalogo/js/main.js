import { categories } from "./data.js";
import { createCarousel } from "./components/Carousel.js";
import { applyTheme, buildSearchText, getStoredProfile, normalizeText, resolveProfileImage, THEME_KEY } from "./utils.js";

const defaultProfile = {
    name: "Visitante",
    image: "assets/perfil_1.png",
    accent: "#e50914",
    vibe: "Descobertas e destaques",
    preference: "em-alta"
};

const state = {
    query: "",
    featuredSelection: null,
    previewSelection: null,
    profile: defaultProfile,
    lastFocusedElement: null
};

const elements = {
    navbar: document.getElementById("navbar"),
    menuToggle: document.getElementById("menu-toggle"),
    navButtons: document.querySelectorAll(".nav-link"),
    searchInput: document.getElementById("catalog-search"),
    themeToggle: document.getElementById("catalog-theme-toggle"),
    resultsCount: document.getElementById("results-count"),
    emptyState: document.getElementById("empty-state"),
    content: document.getElementById("main-content"),
    hero: document.getElementById("hero"),
    heroKicker: document.getElementById("hero-kicker"),
    heroTitle: document.getElementById("hero-title"),
    heroMeta: document.getElementById("hero-meta"),
    heroDescription: document.getElementById("hero-description"),
    heroTags: document.getElementById("hero-tags"),
    heroPlay: document.getElementById("hero-play"),
    heroMore: document.getElementById("hero-more"),
    previewModal: document.getElementById("preview-modal"),
    previewMedia: document.getElementById("preview-media"),
    previewKicker: document.getElementById("preview-kicker"),
    previewTitle: document.getElementById("preview-title"),
    previewMeta: document.getElementById("preview-meta"),
    previewDescription: document.getElementById("preview-description"),
    previewTags: document.getElementById("preview-tags"),
    previewClose: document.getElementById("preview-close"),
    kidsLink: document.getElementById("kids-link"),
    profileIcon: document.getElementById("profile-icon"),
    heroProfileName: document.getElementById("hero-profile-name"),
    heroProfileImage: document.getElementById("hero-profile-image"),
    heroProfileCopy: document.getElementById("hero-profile-copy")
};

function getProfile() {
    return getStoredProfile() || defaultProfile;
}

function applyProfile(profile) {
    const imageSource = resolveProfileImage(profile.image);

    elements.kidsLink.textContent = profile.name;
    elements.profileIcon.src = imageSource;
    elements.profileIcon.alt = `Avatar do perfil ${profile.name}`;
    elements.heroProfileName.textContent = profile.name;
    elements.heroProfileImage.src = imageSource;
    elements.heroProfileImage.alt = `Avatar do perfil ${profile.name}`;
    elements.heroProfileCopy.textContent = `Sugestões pensadas para ${profile.vibe.toLowerCase()}.`;
    document.documentElement.style.setProperty("--profile-accent", profile.accent || "#e50914");
}

function setActiveShortcut(shortcut) {
    elements.navButtons.forEach((button) => {
        button.classList.toggle("is-active", button.dataset.shortcut === shortcut);
    });
}

function getFeaturedSelectionForProfile(profile) {
    const preferredCategory = categories.find((category) => category.id === profile.preference) || categories[0];
    return {
        category: preferredCategory,
        item: preferredCategory.items[0]
    };
}

function getHeroBackground(image) {
    const isLight = document.body.classList.contains("light");
    const overlay = isLight
        ? `
            linear-gradient(90deg, rgba(245, 248, 252, 0.9) 0%, rgba(245, 248, 252, 0.74) 38%, rgba(245, 248, 252, 0.38) 100%),
            linear-gradient(180deg, rgba(245, 248, 252, 0.18) 0%, rgba(245, 248, 252, 0.74) 100%)
        `
        : `
            linear-gradient(90deg, rgba(3, 4, 9, 0.92) 0%, rgba(3, 4, 9, 0.72) 38%, rgba(3, 4, 9, 0.24) 100%),
            linear-gradient(180deg, rgba(3, 4, 9, 0.1) 0%, rgba(3, 4, 9, 0.66) 100%)
        `;

    return `${overlay}, url("${image}")`;
}

function formatItemMeta(item) {
    const baseMeta = [item.subtitle, ...(item.meta || [])];
    return [...baseMeta, item.match].join(" • ");
}

function updateHero(selection) {
    if (!selection) {
        return;
    }

    state.featuredSelection = selection;

    const { item, category } = selection;

    elements.hero.style.backgroundImage = getHeroBackground(item.image);
    elements.heroKicker.textContent = `${category.title} para ${state.profile.name}`;
    elements.heroTitle.textContent = item.title;
    elements.heroMeta.textContent = formatItemMeta(item);
    elements.heroDescription.textContent = item.synopsis;
    elements.heroPlay.textContent = `Assistir trailer de ${item.title}`;
    elements.heroMore.textContent = `Explorar ${category.title}`;
    elements.heroMore.dataset.target = `section-${category.id}`;

    elements.heroTags.innerHTML = "";
    item.tags.forEach((tag) => {
        const tagElement = document.createElement("span");
        tagElement.textContent = tag;
        elements.heroTags.appendChild(tagElement);
    });
}

function openPreview(selection) {
    if (!selection) {
        return;
    }

    const { item, category } = selection;

    state.previewSelection = selection;
    state.lastFocusedElement = document.activeElement;
    elements.previewKicker.textContent = `${category.title} • Trailer oficial`;
    elements.previewTitle.textContent = item.title;
    elements.previewMeta.textContent = formatItemMeta(item);
    elements.previewDescription.textContent = item.synopsis;
    elements.previewMedia.style.backgroundImage = getHeroBackground(item.image);
    elements.previewMedia.innerHTML = `
        <iframe
            src="https://www.youtube.com/embed/${item.trailerId}?autoplay=1&rel=0"
            title="Trailer de ${item.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
        </iframe>
    `;
    elements.previewTags.innerHTML = "";

    item.tags.forEach((tag) => {
        const tagElement = document.createElement("span");
        tagElement.textContent = tag;
        elements.previewTags.appendChild(tagElement);
    });

    elements.previewModal.hidden = false;
    document.body.classList.add("modal-open");
    elements.previewClose.focus();
}

function closePreview() {
    state.previewSelection = null;
    elements.previewModal.hidden = true;
    document.body.classList.remove("modal-open");
    elements.previewMedia.innerHTML = "";

    if (state.lastFocusedElement instanceof HTMLElement) {
        state.lastFocusedElement.focus();
    }
}

function filterCategories(query) {
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) {
        return categories.map((category) => ({
            ...category,
            items: [...category.items]
        }));
    }

    return categories
        .map((category) => ({
            ...category,
            items: category.items.filter((item) => buildSearchText(item, category).includes(normalizedQuery))
        }))
        .filter((category) => category.items.length > 0);
}

function renderCatalog() {
    const filteredCategories = filterCategories(state.query);
    const totalItems = filteredCategories.reduce((sum, category) => sum + category.items.length, 0);

    elements.content.innerHTML = "";

    if (!filteredCategories.length) {
        elements.emptyState.hidden = false;
        elements.resultsCount.textContent = state.query
            ? `0 resultados para "${state.query}"`
            : "Nenhum título disponível";
        return;
    }

    elements.emptyState.hidden = true;
    filteredCategories.forEach((category) => {
        elements.content.appendChild(createCarousel(category));
    });

    elements.resultsCount.textContent = state.query
        ? `${totalItems} resultados para "${state.query}"`
        : `${totalItems} títulos em ${filteredCategories.length} fileiras`;

    const featuredStillVisible = filteredCategories.some((category) =>
        category.id === state.featuredSelection?.category.id &&
        category.items.some((item) => item.title === state.featuredSelection?.item.title)
    );

    if (!featuredStillVisible) {
        updateHero({
            category: filteredCategories[0],
            item: filteredCategories[0].items[0]
        });
    }
}

function bindEvents() {
    elements.menuToggle?.addEventListener("click", () => {
        const isExpanded = elements.menuToggle.getAttribute("aria-expanded") === "true";
        elements.menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        elements.navbar.classList.toggle("menu-open", !isExpanded);
    });

    elements.themeToggle?.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
        applyTheme(nextTheme, elements.themeToggle);
        updateHero(state.featuredSelection);
        if (!elements.previewModal.hidden) {
            openPreview(state.previewSelection);
        }
    });

    elements.searchInput?.addEventListener("input", (event) => {
        state.query = event.target.value;
        if (normalizeText(state.query)) {
            elements.navButtons.forEach((button) => button.classList.remove("is-active"));
        } else {
            setActiveShortcut("");
        }
        renderCatalog();
    });

    elements.navButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const shortcut = button.dataset.shortcut || "";
            setActiveShortcut(shortcut);
            state.query = shortcut;
            elements.searchInput.value = shortcut;
            renderCatalog();
            document.getElementById("main-content")?.scrollIntoView({ behavior: "smooth", block: "start" });
            elements.navbar.classList.remove("menu-open");
            elements.menuToggle?.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("catalog:feature-item", (event) => {
        updateHero(event.detail);
    });

    document.addEventListener("catalog:open-preview", (event) => {
        openPreview(event.detail);
    });

    elements.heroMore?.addEventListener("click", () => {
        const targetId = elements.heroMore.dataset.target;
        if (!targetId) {
            return;
        }

        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    elements.heroPlay?.addEventListener("click", () => {
        openPreview(state.featuredSelection);
    });

    elements.previewClose?.addEventListener("click", closePreview);
    elements.previewModal?.addEventListener("click", (event) => {
        if (event.target instanceof HTMLElement && event.target.dataset.closePreview === "true") {
            closePreview();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !elements.previewModal.hidden) {
            closePreview();
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    state.profile = getProfile();
    applyProfile(state.profile);

    const initialTheme = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(initialTheme, elements.themeToggle);

    updateHero(getFeaturedSelectionForProfile(state.profile));
    renderCatalog();
    bindEvents();
});
