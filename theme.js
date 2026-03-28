const THEME_KEY = "netflixTheme";
const PROFILE_KEY = "perfilAtivo";
const LEGACY_NAME_KEY = "perfilAtivoNome";
const LEGACY_IMAGE_KEY = "perfilAtivoImagem";

const themeToggle = document.getElementById("theme-toggle");
const themeToggleIcon = document.querySelector(".theme-toggle__icon");
const themeToggleLabel = document.querySelector(".theme-toggle__label");
const selectedProfile = document.getElementById("selected-profile");
const resumeProfileButton = document.getElementById("resume-profile");
const savedProfileCard = document.getElementById("saved-profile-card");
const savedProfileAvatar = document.getElementById("saved-profile-avatar");
const savedProfileName = document.getElementById("saved-profile-name");
const savedProfileMeta = document.getElementById("saved-profile-meta");
const manageProfilesButton = document.getElementById("manage-profiles");
const profileButtons = document.querySelectorAll(".profile-card");

function getStoredProfile() {
    try {
        const rawProfile = localStorage.getItem(PROFILE_KEY);
        if (rawProfile) {
            return JSON.parse(rawProfile);
        }
    } catch (error) {
        console.warn("Nao foi possivel ler o perfil salvo.", error);
    }

    const legacyName = localStorage.getItem(LEGACY_NAME_KEY);
    const legacyImage = localStorage.getItem(LEGACY_IMAGE_KEY);

    if (legacyName && legacyImage) {
        return {
            name: legacyName,
            image: legacyImage,
            vibe: "Preferencia salva anteriormente",
            accent: "#e50914",
            preference: "em-alta"
        };
    }

    return null;
}

function saveProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    localStorage.setItem(LEGACY_NAME_KEY, profile.name);
    localStorage.setItem(LEGACY_IMAGE_KEY, profile.image);
}

function applyAccentColor(accentColor) {
    document.documentElement.style.setProperty("--profile-accent", accentColor || "#e50914");
}

function renderSavedProfile(profile) {
    if (!profile) {
        savedProfileCard.hidden = true;
        resumeProfileButton.hidden = true;
        applyAccentColor("#e50914");
        return;
    }

    savedProfileCard.hidden = false;
    resumeProfileButton.hidden = false;
    savedProfileAvatar.src = profile.image;
    savedProfileAvatar.alt = `Avatar do perfil ${profile.name}`;
    savedProfileName.textContent = profile.name;
    savedProfileMeta.textContent = `${profile.vibe || "Perfil salvo"} pronto para continuar.`;
    resumeProfileButton.textContent = `Continuar como ${profile.name}`;
    applyAccentColor(profile.accent);
}

function setTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light", isLight);
    localStorage.setItem(THEME_KEY, theme);

    if (themeToggleIcon) {
        themeToggleIcon.textContent = isLight ? "☀️" : "🌙";
    }

    if (themeToggleLabel) {
        themeToggleLabel.textContent = isLight ? "Tema escuro" : "Tema claro";
    }
}

function navigateToCatalog(profile) {
    document.body.classList.add("is-entering");
    selectedProfile.textContent = `Abrindo o catalogo de ${profile.name}...`;

    window.setTimeout(() => {
        window.location.href = "catalogo/catalogo.html";
    }, 260);
}

function buildProfileFromButton(button) {
    return {
        name: button.dataset.name,
        image: button.dataset.img,
        accent: button.dataset.accent,
        vibe: button.dataset.vibe,
        preference: button.dataset.preference
    };
}

function restoreSavedState() {
    const activeProfile = getStoredProfile();
    applyAccentColor(activeProfile?.accent || "#e50914");

    if (activeProfile) {
        selectedProfile.textContent = `${activeProfile.name} foi o ultimo perfil utilizado.`;
        return;
    }

    selectedProfile.textContent = "Selecione um perfil para abrir o catálogo personalizado.";
}

const initialTheme = localStorage.getItem(THEME_KEY) || "dark";
setTheme(initialTheme);

const savedProfile = getStoredProfile();
renderSavedProfile(savedProfile);

if (savedProfile) {
    selectedProfile.textContent = `${savedProfile.name} foi o ultimo perfil utilizado.`;
}

themeToggle?.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
    setTheme(nextTheme);
});

resumeProfileButton?.addEventListener("click", () => {
    const profile = getStoredProfile();
    if (!profile) {
        selectedProfile.textContent = "Escolha um perfil antes de continuar.";
        return;
    }

    navigateToCatalog(profile);
});

manageProfilesButton?.addEventListener("click", () => {
    document.getElementById("profiles")?.scrollIntoView({ behavior: "smooth", block: "start" });
    selectedProfile.textContent = "Clique em qualquer perfil para atualizar a preferencia salva.";
});

profileButtons.forEach((button) => {
    const previewProfile = buildProfileFromButton(button);

    button.addEventListener("mouseenter", () => {
        applyAccentColor(previewProfile.accent);
        selectedProfile.textContent = `${previewProfile.name}: ${previewProfile.vibe}.`;
    });

    button.addEventListener("focus", () => {
        applyAccentColor(previewProfile.accent);
        selectedProfile.textContent = `${previewProfile.name}: ${previewProfile.vibe}.`;
    });

    button.addEventListener("mouseleave", restoreSavedState);
    button.addEventListener("blur", restoreSavedState);

    button.addEventListener("click", () => {
        saveProfile(previewProfile);
        renderSavedProfile(previewProfile);
        navigateToCatalog(previewProfile);
    });
});
