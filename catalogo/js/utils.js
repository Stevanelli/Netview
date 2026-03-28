export const THEME_KEY = "netflixTheme";
export const PROFILE_KEY = "perfilAtivo";
export const LEGACY_NAME_KEY = "perfilAtivoNome";
export const LEGACY_IMAGE_KEY = "perfilAtivoImagem";

export function normalizeText(value) {
    return (value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

export function getStoredProfile() {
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
            accent: "#e50914",
            vibe: "Preferencia salva anteriormente",
            preference: "em-alta"
        };
    }

    return null;
}

export function resolveProfileImage(imagePath) {
    if (!imagePath) {
        return "../assets/perfil_1.png";
    }

    if (/^https?:\/\//.test(imagePath)) {
        return imagePath;
    }

    const sanitizedPath = imagePath.replace(/^\.\//, "").replace(/^\/+/, "");
    return sanitizedPath.startsWith("assets/") ? `../${sanitizedPath}` : sanitizedPath;
}

export function applyTheme(theme, toggleButton) {
    const isLight = theme === "light";
    document.body.classList.toggle("light", isLight);
    localStorage.setItem(THEME_KEY, theme);

    if (toggleButton) {
        toggleButton.textContent = isLight ? "Tema escuro" : "Tema claro";
    }
}

export function buildSearchText(item, category) {
    return normalizeText([
        item.title,
        item.subtitle,
        item.synopsis,
        item.year,
        item.duration,
        item.match,
        item.rating,
        category.title,
        category.description,
        ...(item.tags || [])
    ].join(" "));
}
