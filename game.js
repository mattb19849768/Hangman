/* ============================================
   GAME INITIALISATION
   ============================================ */

let selectedPlayer = null;
let selectedCategory = null;

let word = "";
let displayWord = [];
let wrongLetters = [];
let maxWrong = 10;
let wrongCount = 0;

let streak = 0;

document.addEventListener("DOMContentLoaded", () => {
    selectedPlayer = Shared.getSelectedPlayer();
    selectedCategory = Shared.getSelectedCategory();
	
	document.getElementById("categoryDisplay").textContent =
    "Category: " + selectedCategory.toUpperCase();


    if (!selectedPlayer) {
        alert("No player selected.");
        window.location.href = "index.html";
        return;
    }

    loadUIStats();
    loadWord();
    buildKeyboard();

    document.getElementById("backBtn").addEventListener("click", () => {
        window.location.href = "index.html";
    });

    document.getElementById("hintBtn").addEventListener("click", giveHint);
});


/* ============================================
   LOAD PLAYER STATS INTO UI
   ============================================ */

function loadUIStats() {
    document.getElementById("levelDisplay").textContent = `Lvl ${selectedPlayer.level}`;
    document.getElementById("xpDisplay").textContent = `${selectedPlayer.xp} XP`;
    document.getElementById("streakDisplay").textContent = `🔥 ${selectedPlayer.bestStreak}`;
}

/* ============================================
   WORD LISTS BY CATEGORY
   ============================================ */

const WORD_BANK = {

    "Animals": [
        "tiger","lion","cheetah","leopard","panther","elephant","giraffe","hippopotamus",
        "rhinoceros","buffalo","zebra","kangaroo","koala","panda","gorilla","chimpanzee",
        "baboon","meerkat","otter","dolphin","whale","shark","octopus","penguin","flamingo",
        "eagle","falcon","vulture","tortoise","alligator","crocodile","wombat","lemur",
        "hyena","antelope","moose","reindeer","walrus","seal"
    ],

    "Films & TV": [
        "inception","interstellar","gladiator","avatar","titanic","rocky","jaws","goodfellas",
        "scarface","godfather","matrix","terminator","alien","predator","frozen","encanto",
        "coco","up","ratatouille","shrek","dune","oppenheimer","barbie","superbad","deadpool",
        "friends","seinfeld","lost","sherlock","vikings","breaking bad","stranger things",
        "the mandalorian","succession","house of the dragon","ghostbusters","robocop","heat"
    ],

    "Singers": [
        "adele","beyonce","rihanna","drake","ed sheeran","dua lipa","the weeknd","justin bieber",
        "ariana grande","taylor swift","billie eilish","post malone","bruno mars","lady gaga",
        "katy perry","shakira","sam smith","lizzo","doja cat","olivia rodrigo","snoop dogg",
        "eminem","kendrick lamar","travis scott","usher","coldplay","nirvana","queen",
        "metallica","green day","linkin park","imagine dragons"
    ],

    "Star Wars": [
        // Characters
        "luke skywalker","anakin skywalker","obi wan kenobi","yoda","emperor palpatine",
        "darth vader","darth maul","ahsoka tano","padme amidala","leia organa","han solo",
        "chewbacca","lando calrissian","rey palpatine","finn","poe dameron","general grievous",
        "count dooku","jango fett","boba fett","the mandalorian","din djarin","grogu",
        "sabine wren","ezra bridger","grand admiral thrawn","director krennic","grand moff tarkin",
        "admiral ackbar","wicket",

        // Planets
        "tatooine","coruscant","naboo","mustafar","kamino","geonosis","jakku","kashyyyk",
        "dagobah","hoth","endor","yavin","scarif","jedha","alderaan","dathomir","ahch to",
        "exegol","bespin","skako minor"
    ],

    "Marvel": [
        "iron man","spider man","thor","hulk","black widow","hawkeye","captain america",
        "winter soldier","falcon","vision","scarlet witch","ultron","thanos","loki","ant man",
        "the wasp","star lord","gamora","drax","groot","rocket raccoon","nebula","yondu",
        "shuri","tchalla","killmonger","deadpool","wolverine","magneto","storm","cyclops",
        "rogue","beast","daredevil","punisher","doctor strange","captain marvel","she hulk"
    ],

    "Countries": [
        "united kingdom","united states of america","canada","mexico","brazil","argentina","france",
        "germany","italy","spain","portugal","netherlands","belgium","sweden","norway",
        "finland","denmark","switzerland","austria","poland","greece","turkey","egypt",
        "south africa","nigeria","kenya","india","china","japan","south korea","australia",
        "new zealand, former yugoslavian republic of macedonia"
    ],

    "Capital cities": [
        "london","washington dc","ottawa","mexico city","brasilia","buenos aires","paris",
        "berlin","rome","madrid","lisbon","amsterdam","brussels","stockholm","oslo",
        "helsinki","copenhagen","bern","vienna","warsaw","athens","ankara","cairo",
        "pretoria","abuja","nairobi","new delhi","beijing","tokyo","seoul","canberra",
        "wellington"
    ],

    "Pokemon": [
        "pikachu","bulbasaur","charmander","squirtle","jigglypuff","meowth","psyduck",
        "snorlax","mewtwo","mew","eevee","vaporeon","jolteon","flareon","umbreon","espeon",
        "dragonite","gyarados","magikarp","charizard","blastoise","venusaur","machamp",
        "alakazam","gengar","onix","lapras","ditto","articuno","zapdos","moltres","lugia",
        "ho oh","celebi","treecko","torchic","mudkip","gardevoir","absol","metagross"
    ],
	
	    "Disney characters": [
        "snow white","cinderella","belle","ariel","rapunzel","jasmine","genie",
        "jafar","mickey mouse","minnie mouse","sleeping beauty","mulan","pocahontas","tiana",
		"maleficent","ursula","beast","gaston","the seven dwarfs","aladdin","magic carpet","the sultan","daffy duck","donald duck","princess ana","prince charming","king daddy","queen mama","prince peter"
    ]
};


/* ============================================
   LOAD WORD
   ============================================ */

function loadWord() {
    const list = WORD_BANK[selectedCategory];
    word = list[Math.floor(Math.random() * list.length)].toLowerCase();

displayWord = word.split("").map(char => char === " " ? " " : "_");

    updateWordDisplay();
    updateWrongLetters();
    updateHangman();
}

/* ============================================
   UPDATE UI ELEMENTS
   ============================================ */

function updateWordDisplay() {
    const container = document.getElementById("wordDisplay");
    container.innerHTML = "";

    const words = word.split(" "); // split into separate words

    words.forEach((w, index) => {
        const line = document.createElement("div");
        line.className = "word-line";

        w.split("").forEach((char, i) => {
            const span = document.createElement("span");

            const displayChar = displayWord[word.indexOf(w) + i];

            if (displayChar === " ") {
                span.textContent = " ";
            } else {
                span.textContent = displayChar.toUpperCase();
                if (displayChar !== "_") span.classList.add("letter-reveal");
            }

            line.appendChild(span);
            line.append(" ");
        });

        // Add slash between words
        if (index < words.length - 1) {
            const slash = document.createElement("div");
            slash.textContent = "/";
            slash.className = "word-slash";
            container.appendChild(line);
            container.appendChild(slash);
        } else {
            container.appendChild(line);
        }
    });
}



function updateWrongLetters() {
    document.getElementById("wrongLetters").textContent =
    wrongLetters.map(l => l.toUpperCase()).join(" ");

}

function updateHangman() {
    const container = document.getElementById("hangmanContainer");
    container.innerHTML = getHangmanSVG(wrongCount);
}

/* ============================================
   KEYBOARD
   ============================================ */

function buildKeyboard() {
    const keyboard = document.getElementById("keyboard");
    keyboard.innerHTML = "";

    const rows = [
        "ABCDEFGHIJ",
        "KLMNOPQRS",
        "TUVWXYZ"
    ];

    rows.forEach(row => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "keyboard-row";

        row.split("").forEach(letter => {
            const btn = document.createElement("button");
            btn.className = "key";
            btn.textContent = letter;
            btn.dataset.letter = letter.toLowerCase();
            btn.addEventListener("click", () => handleGuess(letter.toLowerCase(), btn));
            rowDiv.appendChild(btn);
        });

        keyboard.appendChild(rowDiv);
    });
}


/* ============================================
   HANDLE GUESS
   ============================================ */

function handleGuess(letter, btn) {
    btn.disabled = true;

    if (word.replace(/ /g, "").includes(letter)) {

        word.split("").forEach((char, i) => {
            if (char === letter) displayWord[i] = letter;
        });

        updateWordDisplay();

if (!displayWord.includes("_")) {
    requestAnimationFrame(() => {
        requestAnimationFrame(() => winGame());
    });
}

    } else {
        wrongLetters.push(letter);
        wrongCount++;

        updateWrongLetters();
        updateHangman();

        if (wrongCount >= maxWrong) {
            loseGame();
        }
    }
}

/* ============================================
   HINT SYSTEM
   ============================================ */

function giveHint() {
    // Find first unrevealed letter in the actual word
    let revealIndex = -1;

    for (let i = 0; i < word.length; i++) {
        if (word[i] !== " " && displayWord[i] === "_") {
            revealIndex = i;
            break;
        }
    }

    if (revealIndex === -1) return; // no hint possible

    const letter = word[revealIndex].toLowerCase();

    // Find the matching keyboard button
    const btn = document.querySelector(`.key[data-letter="${letter}"]`);

    if (btn && !btn.disabled) {
        handleGuess(letter, btn);
        btn.disabled = true;
    }

    // XP penalty
    Shared.addXP(selectedPlayer, -10);
    loadUIStats();

    // Update display after reveal
    updateWordDisplay();
}



/* ============================================
   WIN / LOSE LOGIC
   ============================================ */

function winGame() {
    streak++;
    Shared.updateBestStreak(selectedPlayer, streak);

    Shared.addXP(selectedPlayer, 20);

showResult("You Win!", `The word was "${word}". +20 XP`);

}

function loseGame() {
    streak = 0;

showResult("You Lost!", `The word was "${word}".`);

}

/* ============================================
   HANGMAN SVG ENGINE (6 STAGES)
   ============================================ */

function getHangmanSVG(stage) {

    const parts = [

        // 0 - blank
        "",

        // 1 - base
        `<line x1="20" y1="200" x2="200" y2="200" stroke="black" stroke-width="6"/>`,

        // 2 - pole
        `<line x1="60" y1="200" x2="60" y2="20" stroke="black" stroke-width="6"/>`,

        // 3 - beam
        `<line x1="60" y1="20" x2="140" y2="20" stroke="black" stroke-width="6"/>`,

        // 4 - rope
        `<line x1="140" y1="20" x2="140" y2="40" stroke="black" stroke-width="6"/>`,

        // 5 - head
        `<circle cx="140" cy="60" r="20" stroke="black" stroke-width="4" fill="none"/>`,

        // 6 - body
        `<line x1="140" y1="80" x2="140" y2="130" stroke="black" stroke-width="4"/>`,

        // 7 - left arm
        `<line x1="140" y1="100" x2="110" y2="80" stroke="black" stroke-width="4"/>`,

        // 8 - right arm
        `<line x1="140" y1="100" x2="170" y2="80" stroke="black" stroke-width="4"/>`,

        // 9 - left leg
        `<line x1="140" y1="130" x2="120" y2="160" stroke="black" stroke-width="4"/>`,

        // 10 - right leg
        `<line x1="140" y1="130" x2="160" y2="160" stroke="black" stroke-width="4"/>`
    ];

    // Combine all parts up to current stage
    const svgContent = parts.slice(0, stage + 1).join("");

    return `
    <svg viewBox="0 0 220 220">
        ${svgContent}
    </svg>`;
}


/* ============================================
   End modal
   ============================================ */

function showResult(title, message) {
    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultMessage").textContent = message;

    const overlay = document.getElementById("resultOverlay");
    overlay.style.display = "flex";

    document.getElementById("playAgainBtn").onclick = () => window.location.reload();
    document.getElementById("menuBtn").onclick = () => window.location.href = "index.html";
}


