/* ============================================
   SHARED CONSTANTS
   ============================================ */

const CATEGORIES = [
    "Animals",
    "Films & TV",
    "Singers",
    "Star Wars",
    "Marvel",
	"Countries",
	"Capital cities",
	"Pokemon",
	"Disney characters"
];

/* ============================================
   LOCAL STORAGE HELPERS
   ============================================ */

function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function load(key, fallback = null) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
}

/* ============================================
   PLAYER SYSTEM
   ============================================ */

function getPlayers() {
    return load("hangman_players", []);
}

function savePlayers(players) {
    save("hangman_players", players);
}

function createPlayer(name, avatar, theme) {
    const players = getPlayers();

    const newPlayer = {
        id: Date.now(),
        name,
        avatar,
        theme,
        xp: 0,
        level: 1,
        bestStreak: 0
    };

    players.push(newPlayer);
    savePlayers(players);

    return newPlayer;
}

function getPlayerById(id) {
    return getPlayers().find(p => p.id === id) || null;
}

function updatePlayer(updatedPlayer) {
    const players = getPlayers().map(p =>
        p.id === updatedPlayer.id ? updatedPlayer : p
    );
    savePlayers(players);
}

function deletePlayer(id) {
    const players = getPlayers().filter(p => p.id !== id);
    savePlayers(players);
}

/* ============================================
   SELECTED PLAYER & CATEGORY
   ============================================ */

function setSelectedPlayer(id) {
    save("hangman_selectedPlayer", id);
}

function getSelectedPlayer() {
    const id = load("hangman_selectedPlayer", null);
    return id ? getPlayerById(id) : null;
}

function setSelectedCategory(category) {
    save("hangman_selectedCategory", category);
}

function getSelectedCategory() {
    return load("hangman_selectedCategory", "Animals");
}

/* ============================================
   THEME SYSTEM
   ============================================ */

function setGlobalTheme(theme) {
    save("hangman_globalTheme", theme);
}

function getGlobalTheme() {
    return load("hangman_globalTheme", null);
}

function setGlobalOverride(enabled) {
    save("hangman_globalOverride", enabled);
}

function getGlobalOverride() {
    return load("hangman_globalOverride", false);
}

function getActiveTheme() {
    const override = getGlobalOverride();
    if (override) return getGlobalTheme();

    const player = getSelectedPlayer();
    return player ? player.theme : "Western";
}

/* ============================================
   LEADERBOARD
   ============================================ */

function getLeaderboard() {
    return getPlayers().sort((a, b) => b.xp - a.xp);
}

/* ============================================
   XP / LEVEL SYSTEM
   ============================================ */

function addXP(player, amount) {
    player.xp += amount;

    // Level up every 100 XP
    const newLevel = Math.floor(player.xp / 100) + 1;
    if (newLevel > player.level) {
        player.level = newLevel;
    }

    updatePlayer(player);
}

/* ============================================
   STREAK SYSTEM
   ============================================ */

function updateBestStreak(player, streak) {
    if (streak > player.bestStreak) {
        player.bestStreak = streak;
        updatePlayer(player);
    }
}

/* ============================================
   EXPORT (GLOBAL)
   ============================================ */

window.Shared = {
    CATEGORIES,
    save,
    load,
    getPlayers,
    savePlayers,
    createPlayer,
    getPlayerById,
    updatePlayer,
    deletePlayer,
    setSelectedPlayer,
    getSelectedPlayer,
    setSelectedCategory,
    getSelectedCategory,
    setGlobalTheme,
    getGlobalTheme,
    setGlobalOverride,
    getGlobalOverride,
    getActiveTheme,
    getLeaderboard,
    addXP,
    updateBestStreak
};
