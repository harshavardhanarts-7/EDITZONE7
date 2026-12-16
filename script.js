
// EDITZONE7 - WEBSITE FUNCTIONALITY

// RESOURCE DATABASE
// Add new resources to this list as your website grows.

const resources = [
    {
        id: 1,
        name: "Velocity Edit Template",
        category: "Templates",
        app: "Alight Motion",
        type: "Free",
        icon: "⚡",
        description: "A creative velocity editing template for short videos.",
        fileUrl: ""
    },
    {
        id: 2,
        name: "Cinematic Colour Preset",
        category: "Presets",
        app: "Premiere Pro",
        type: "Premium",
        icon: "🎨",
        description: "A cinematic colour grading preset for video projects.",
        fileUrl: ""
    },
    {
        id: 3,
        name: "Smooth Zoom Transition",
        category: "Transitions",
        app: "CapCut",
        type: "Free",
        icon: "🔄",
        description: "A smooth zoom transition for creative edits.",
        fileUrl: ""
    },
    {
        id: 4,
        name: "Glitch Effect Pack",
        category: "Effects",
        app: "After Effects",
        type: "Premium",
        icon: "💥",
        description: "A collection of glitch-style visual effects.",
        fileUrl: ""
    },
    {
        id: 5,
        name: "Cinematic Light Overlay",
        category: "Overlays",
        app: "VN",
        type: "Free",
        icon: "🌌",
        description: "Creative light overlays for your videos.",
        fileUrl: ""
    },
    {
        id: 6,
        name: "Professional Shake Pack",
        category: "Effects",
        app: "Alight Motion",
        type: "Premium",
        icon: "🔥",
        description: "A collection of shake effects for creative editing.",
        fileUrl: ""
    },
    {
        id: 7,
        name: "Neon Intro Template",
        category: "Templates",
        app: "CapCut",
        type: "Free",
        icon: "💜",
        description: "A neon-inspired introduction template.",
        fileUrl: ""
    },
    {
        id: 8,
        name: "Sound Effects Collection",
        category: "Audio",
        app: "Premiere Pro",
        type: "Premium",
        icon: "🎧",
        description: "Creative sound effects for video projects.",
        fileUrl: ""
    },
    {
        id: 9,
        name: "Film Grain Overlay",
        category: "Overlays",
        app: "After Effects",
        type: "Free",
        icon: "🎞️",
        description: "A film grain overlay for cinematic visuals.",
        fileUrl: ""
    }
];

// WEBSITE STATE

let activeType = "All";
let activeCategory = "All";
let activeApp = "All";
let searchText = "";

let favorites = [];

// HTML ELEMENTS

const resourceGrid =
    document.getElementById("resourceGrid");

const searchInput =
    document.getElementById("searchInput");

const appFilter =
    document.getElementById("appFilter");

const emptyMessage =
    document.getElementById("emptyMessage");

const modal =
    document.getElementById("resourceModal");

const modalDetails =
    document.getElementById("modalDetails");

// DISPLAY RESOURCES

function displayResources() {

    resourceGrid.innerHTML = "";

    const filteredResources = resources.filter(item => {

        const matchesType =
            activeType === "All" ||
            item.type === activeType;

        const matchesCategory =
            activeCategory === "All" ||
            item.category === activeCategory;

        const matchesApp =
            activeApp === "All" ||
            item.app === activeApp;

        const matchesSearch =
            (item.name + " " +
            item.category + " " +
            item.app).toLowerCase()
            .includes(searchText.toLowerCase());

        return matchesType &&
               matchesCategory &&
               matchesApp &&
               matchesSearch;
    });

    emptyMessage.style.display =
        filteredResources.length === 0
        ? "block" : "none";

    filteredResources.forEach(item => {

        const card = document.createElement("article");

        card.className = "resource-card";

        const isFavorite =
            favorites.includes(item.id);

        const labelClass =
            item.type === "Premium"
            ? "premium-label" : "free-label";

        card.innerHTML = `
            <div class="resource-art">
                <span>${item.icon}</span>

                <span class="${labelClass}">
                    ${item.type}
                </span>

                <button
                    class="favorite-btn ${isFavorite ? "saved" : ""}"
                    data-favorite="${item.id}"
                    aria-label="Add to favourites">
                    ${isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <div class="resource-info">

                <div class="resource-meta">
                    <span>${item.category}</span>
                    <span>${item.app}</span>
                </div>

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <div class="resource-actions">

                    <button data-preview="${item.id}">
                        Preview
                    </button>

                    <button
                        class="download-btn"
                        data-download="${item.id}">
                        ${item.type === "Free" ? "Download" : "Premium"}
                    </button>

                </div>
            </div>
        `;

        resourceGrid.appendChild(card);
    });
}

// FILTER BUTTONS

document.querySelectorAll(".filter-btn")
.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        activeType = button.dataset.filter;

        displayResources();
    });
});

// CATEGORY BUTTONS

document.querySelectorAll(".category-card")
.forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.category;

        document.getElementById("resources")
        .scrollIntoView({ behavior: "smooth" });

        displayResources();
    });
});

// SEARCH FUNCTION

searchInput.addEventListener("input", () => {

    searchText = searchInput.value.trim();

    displayResources();
});

document.getElementById("searchBtn")
.addEventListener("click", () => {

    searchText = searchInput.value.trim();

    displayResources();

    document.getElementById("resources")
    .scrollIntoView({ behavior: "smooth" });
});

// APPLICATION FILTER

appFilter.addEventListener("change", () => {

    activeApp = appFilter.value;

    displayResources();
});

// CARD BUTTON ACTIONS

resourceGrid.addEventListener("click", event => {

    const previewButton =
        event.target.closest("[data-preview]");

    const favoriteButton =
        event.target.closest("[data-favorite]");

    const downloadButton =
        event.target.closest("[data-download]");

    if (previewButton) {

        const id = Number(previewButton.dataset.preview);

        showPreview(id);
    }

    if (favoriteButton) {

        const id = Number(favoriteButton.dataset.favorite);

        toggleFavorite(id);
    }

    if (downloadButton) {

        const id = Number(downloadButton.dataset.download);

        downloadResource(id);
    }
});

// FAVOURITES

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);
    }

    displayResources();
}

// RESOURCE PREVIEW

function showPreview(id) {

    const item = resources.find(resource => resource.id === id);

    if (!item) return;

    modalDetails.innerHTML = `
        <div style="font-size:55px;text-align:center;">
            ${item.icon}
        </div>

        <h2>${item.name}</h2>

        <p>${item.description}</p>

        <p><strong>Category:</strong> ${item.category}</p>

        <p><strong>Application:</strong> ${item.app}</p>

        <p><strong>Access:</strong> ${item.type}</p>

        <button
            class="primary-btn"
            id="modalDownload">
            ${item.type === "Free" ? "Download Resource" : "Premium Resource"}
        </button>
    `;

    modal.classList.add("show");

    document.getElementById("modalDownload")
    .addEventListener("click", () => {
        downloadResource(id);
    });
}

// DOWNLOAD SYSTEM

function downloadResource(id) {

    const item = resources.find(resource => resource.id === id);

    if (!item) return;

    if (item.type === "Premium") {

        alert("This is a Premium resource. Premium access is not yet activated.");

        return;
    }

    if (!item.fileUrl) {

        alert("This resource is currently a demo. Add your actual download file URL to the resource database.");

        return;
    }

    window.open(item.fileUrl, "_blank");
}

// CLOSE PREVIEW

document.getElementById("closeModal")
.addEventListener("click", () => {

    modal.classList.remove("show");
});

modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.classList.remove("show");
    }
});

// MOBILE NAVIGATION

const menuToggle =
    document.getElementById("menuToggle");

const navMenu =
    document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");
    });
});

// INITIALIZE WEBSITE

displayResources();

console.log("EDITZONE7 website loaded successfully!");
/**
 * Download a resource.
 * @param {number} id
 */

function downloadResource(id) {

    const item = resources.find(resource => resource.id === id);

    if (!item) return;

    if (item.type === "Premium") {

        alert("This is a Premium resource. Premium access is not yet activated.");

        return;
    }

    if (!item.fileUrl) {

        alert("This resource is currently a demo. Add your actual download file URL to the resource database.");

        return;
    }

    window.open(item.fileUrl, "_blank");
}

// ==========================================
// CLOSE PREVIEW
// ==========================================

const closeModal = document.getElementById("closeModal");

if (closeModal && modal) {

    closeModal.addEventListener("click", () => {

        modal.classList.remove("show");

    });
}

if (modal) {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.remove("show");
        }
    });
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("open");

    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");

        });
    });
}

// ==========================================
// INITIALIZE WEBSITE
// =========================================


const SUPABASE_URL = "241d70cd-bfc6-4114-ae88-b02ff6426bac";
const SUPABASE_KEY = "sb_publishable_wB8gdULwd3FL0kTz0TcgUQ_EuWmiSNa";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Load resources from Supabase
async function loadResources() {
    const { data, error } = await supabaseClient
        .from("Resources")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("EDITZONE7 loading error:", error.message);
        return;
    }

    resources = data.map(function (item = {}) {
       return {
        id: item.id,
        name: item.title,
        category: item.category,
        app: "General",
        type: item.is_premium ? "Premium" : "Free",
        icon: "🎬",
        description: item.description || "",
        fileUrl: item.download_url || ""
       };
    });

    displayResources();

    console.log("EDITZONE7 resources loaded:", resources);
}

loadResources();
