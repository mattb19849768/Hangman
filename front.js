/* ============================================
   FRONT PAGE INITIALISATION
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
    loadPlayersIntoSelects();
    loadCategories();
    setupThemeGrids();
    setupAvatarGrid();
    setupTabs();
    setupSettingsModal();
    setupNewPlayerModal();
    setupStartButton();
});

/* ============================================
   LOAD PLAYERS
   ============================================ */

function loadPlayersIntoSelects() {
    const players = Shared.getPlayers();
    const playerSelect = document.getElementById("playerSelect");
    const settingsPlayerSelect = document.getElementById("settingsPlayerSelect");

    playerSelect.innerHTML = "";
    settingsPlayerSelect.innerHTML = "";

    players.forEach(p => {
        const opt1 = document.createElement("option");
        opt1.value = p.id;
        opt1.textContent = p.name;

        const opt2 = opt1.cloneNode(true);

        playerSelect.appendChild(opt1);
        settingsPlayerSelect.appendChild(opt2);
    });

    // Auto-select last used player
    const selected = Shared.getSelectedPlayer();
    if (selected) {
        playerSelect.value = selected.id;
        settingsPlayerSelect.value = selected.id;
    }
}

/* ============================================
   LOAD CATEGORIES
   ============================================ */

function loadCategories() {
    const categorySelect = document.getElementById("categorySelect");
    categorySelect.innerHTML = "";

    Shared.CATEGORIES.forEach(cat => {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = cat;
        categorySelect.appendChild(opt);
    });

    categorySelect.value = Shared.getSelectedCategory();
}

/* ============================================
   START GAME BUTTON
   ============================================ */

function setupStartButton() {
    document.getElementById("startGameBtn").addEventListener("click", () => {
        const playerId = document.getElementById("playerSelect").value;
        const category = document.getElementById("categorySelect").value;

        if (!playerId) {
            alert("Please select a player first.");
            return;
        }

        Shared.setSelectedPlayer(Number(playerId));
        Shared.setSelectedCategory(category);

        window.location.href = "game.html";
    });
}

/* ============================================
   SETTINGS MODAL
   ============================================ */

function setupSettingsModal() {
    const overlay = document.getElementById("settingsOverlay");
    const btn = document.getElementById("settingsBtn");
    const closeBtn = document.getElementById("closeSettingsBtn");

    btn.addEventListener("click", () => overlay.style.display = "flex");
    closeBtn.addEventListener("click", () => overlay.style.display = "none");
}

/* ============================================
   TABS
   ============================================ */

function setupTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(btn.dataset.tab).classList.add("active");

            if (btn.dataset.tab === "leaderboardTab") loadLeaderboard();
        });
    });

    // Default tab
    tabBtns[0].click();
}

/* ============================================
   LEADERBOARD
   ============================================ */

function loadLeaderboard() {
    const list = document.getElementById("leaderboardList");
    list.innerHTML = "";

    const board = Shared.getLeaderboard();

    board.forEach((p, i) => {
        const div = document.createElement("div");
        div.textContent = `${i + 1}. ${p.name} — ${p.xp} XP (Lvl ${p.level})`;
        list.appendChild(div);
    });
}

/* ============================================
   THEME GRIDS
   ============================================ */

const THEMES = ["Western", "Space", "Neon", "Forest"];

function setupThemeGrids() {
    const playerGrid = document.getElementById("playerThemeGrid");
    const globalGrid = document.getElementById("globalThemeGrid");
    const newPlayerGrid = document.getElementById("newPlayerThemeGrid");

    THEMES.forEach(theme => {
        playerGrid.appendChild(makeThemeCard(theme, "player"));
        globalGrid.appendChild(makeThemeCard(theme, "global"));
        newPlayerGrid.appendChild(makeThemeCard(theme, "newPlayer"));
    });

    // Global override toggle
    const chk = document.getElementById("globalOverrideChk");
    const section = document.getElementById("globalThemeSection");

    chk.checked = Shared.getGlobalOverride();
    if (chk.checked) section.classList.remove("hidden");

    chk.addEventListener("change", () => {
        Shared.setGlobalOverride(chk.checked);
        if (chk.checked) section.classList.remove("hidden");
        else section.classList.add("hidden");
    });
}

function makeThemeCard(theme, mode) {
    const wrapper = document.createElement("div");
    wrapper.style.textAlign = "center";

    const card = document.createElement("div");
    card.className = `theme-card theme-${theme.toLowerCase()}-card`;
    card.dataset.theme = theme;

    const label = document.createElement("div");
    label.className = "theme-label";
    label.textContent = theme;

    wrapper.appendChild(card);
    wrapper.appendChild(label);

    card.addEventListener("click", () => {
        if (mode === "player") {
            const player = Shared.getSelectedPlayer();
            if (!player) return;

            player.theme = theme;
            Shared.updatePlayer(player);
            highlightSelectedTheme("playerThemeGrid", theme);
        }

        if (mode === "global") {
            Shared.setGlobalTheme(theme);
            highlightSelectedTheme("globalThemeGrid", theme);
        }

        if (mode === "newPlayer") {
            newPlayerSelectedTheme = theme;
            highlightSelectedTheme("newPlayerThemeGrid", theme);
        }
    });

    return wrapper;
}

function highlightSelectedTheme(gridId, theme) {
    const cards = document.querySelectorAll(`#${gridId} .theme-card`);
    cards.forEach(c => c.classList.remove("selected"));

    const selected = [...cards].find(c => c.dataset.theme === theme);
    if (selected) selected.classList.add("selected");
}

/* ============================================
   AVATAR GRID
   ============================================ */

let newPlayerSelectedAvatar = null;
let newPlayerSelectedTheme = "Western";

function setupAvatarGrid() {
    const grid = document.getElementById("avatarGrid");
    grid.innerHTML = "";

    const avatars = ["😀", "😎", "🤖", "🐱", "🐵", "🐼"];

    avatars.forEach(icon => {
        const div = document.createElement("div");
        div.className = "avatar-option flex-center";
        div.textContent = icon;

        div.addEventListener("click", () => {
            newPlayerSelectedAvatar = icon;
            highlightAvatar(icon);
        });

        grid.appendChild(div);
    });
}

function highlightAvatar(icon) {
    const avatars = document.querySelectorAll(".avatar-option");
    avatars.forEach(a => a.classList.remove("selected"));

    const selected = [...avatars].find(a => a.textContent === icon);
    if (selected) selected.classList.add("selected");
}

/* ============================================
   NEW PLAYER MODAL
   ============================================ */

function setupNewPlayerModal() {
    const overlay = document.getElementById("newPlayerOverlay");
    const openBtn = document.getElementById("newPlayerBtn");
    const cancelBtn = document.getElementById("createPlayerCancel");
    const confirmBtn = document.getElementById("createPlayerConfirm");

    openBtn.addEventListener("click", () => overlay.style.display = "flex");
    cancelBtn.addEventListener("click", () => overlay.style.display = "none");

    confirmBtn.addEventListener("click", () => {
        const name = document.getElementById("newPlayerName").value.trim();

        if (!name) {
            alert("Enter a name.");
            return;
        }
        if (!newPlayerSelectedAvatar) {
            alert("Choose an avatar.");
            return;
        }

        const player = Shared.createPlayer(name, newPlayerSelectedAvatar, newPlayerSelectedTheme);

        loadPlayersIntoSelects();
        Shared.setSelectedPlayer(player.id);

        overlay.style.display = "none";
    });

    // Delete player
    document.getElementById("deletePlayerBtn").addEventListener("click", () => {
        const id = Number(document.getElementById("settingsPlayerSelect").value);
        if (!id) return;

        if (confirm("Delete this player?")) {
            Shared.deletePlayer(id);
            loadPlayersIntoSelects();
        }
    });
}
