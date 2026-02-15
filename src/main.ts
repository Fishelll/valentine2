// ❤️ СЕРДЦА
function createHeart(): void {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";
    heart.style.opacity = (Math.random() * 0.5 + 0.5).toString();
    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

// ======================
// ЭЛЕМЕНТЫ
// ======================
const envelope = document.getElementById("envelope") as HTMLElement;

const textWindow = document.getElementById("textWindow") as HTMLElement;
const foldersWindow = document.getElementById("foldersWindow") as HTMLElement;
const photoWindow = document.getElementById("photoWindow") as HTMLElement;

const closeText = document.getElementById("closeWindow") as HTMLElement;
const backToText = document.getElementById("backToText") as HTMLElement;
const backToFolders = document.getElementById("backToFolders") as HTMLElement;

const textEl = document.getElementById("typedText") as HTMLElement;
const surpriseBtn = document.querySelector(".surprise-btn") as HTMLElement;
const folder1 = document.getElementById("folder1") as HTMLElement;


// ======================
// ТЕКСТ
// ======================
const emojiUrl =
    "https://cdn.pixabay.com/animation/2022/11/03/14/57/14-57-16-952_512.gif";

const text = `
Я не знаю, сколько вселенных существует,<br>
но в любой их версии я бы всё равно выбрал тебя.<br>
Очень люблю тебя, милая 💖<br>
Этот сайтик для тебя<br>
<img src="${emojiUrl}" class="emoji">
`;

let index = 0;
let typingInterval: number | null = null;

function startTyping(): void {
    if (typingInterval) clearInterval(typingInterval);

    textEl.innerHTML = "";
    index = 0;

    typingInterval = window.setInterval(() => {
        if (text[index] === "<") {
            const end = text.indexOf(">", index);
            if (end !== -1) {
                textEl.innerHTML += text.slice(index, end + 1);
                index = end + 1;
            }
        } else {
            textEl.innerHTML += text[index];
            index++;
        }

        if (index >= text.length) {
            clearInterval(typingInterval!);
            typingInterval = null;
        }
    }, 60);
}

// ======================
// УТИЛИТА
// ======================
function hideAll() {
    textWindow.classList.add("hidden");
    foldersWindow.classList.add("hidden");
    photoWindow.classList.add("hidden");
    gameWindow.classList.add("hidden");
    videoWindow.classList.add("hidden");
    flowersWindow.classList.add("hidden"); // ← ВОТ ЭТО ДОБАВИТЬ
}




// ======================
// ЛОГИКА
// ======================

// ✉️ открыть письмо
envelope.addEventListener("click", () => {
    hideAll();
    textWindow.classList.remove("hidden");
    startTyping();
});

// ❌ закрыть письмо
closeText.addEventListener("click", () => {
    hideAll();
});

// 💌 к папкам
surpriseBtn.addEventListener("click", () => {
    hideAll();
    foldersWindow.classList.remove("hidden");
});

// ⬅️ назад к письму
backToText.addEventListener("click", () => {
    hideAll();
    textWindow.classList.remove("hidden");
});

// 📁 сюрприз 1 → фото
folder1.addEventListener("click", () => {
    hideAll();
    photoWindow.classList.remove("hidden");
});

// ⬅️ назад к папкам
backToFolders.addEventListener("click", () => {
    hideAll();
    foldersWindow.classList.remove("hidden");

    // ⭐ ДОБАВЛЕНО: помечаем папку как просмотренную
    folder1.classList.add("viewed");
});

const startDate = new Date("2025-12-18T00:00:00");

function updateLoveTimer() {
    const now = new Date();
    const diff = now.getTime() - startDate.getTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const timerEl = document.getElementById("loveTimer")!;

    timerEl.innerHTML = `
        ❤️
        <div class="timer-text">
            Вместе<br>
            ${days} дн<br>
            ${hours}ч ${minutes}м ${seconds}с
        </div>
    `;
}

setInterval(updateLoveTimer, 1000);
updateLoveTimer();

// ======================
// 🎵 SOUND CLOUD МУЗЫКА (LOOP FIX)
// ======================

declare const SC: any;

const iframeElement = document.getElementById("scPlayer") as HTMLIFrameElement;
const musicBtn = document.getElementById("musicToggle") as HTMLDivElement;

const widget = SC.Widget(iframeElement);

let isPlaying = false;
let userStarted = false;
let musicWasPlayingBeforeVideo = false;


// 🔁 зацикливание
widget.bind(SC.Widget.Events.FINISH, () => {
    if (userStarted) {
        widget.play();
    }
});
widget.bind(SC.Widget.Events.READY, () => {
    widget.setVolume(3); 
});

// ▶️ запуск после первого клика по странице
document.addEventListener(
    "click",
    () => {
        if (!userStarted) {
            widget.play();
            isPlaying = true;
            userStarted = true;
            musicBtn.textContent = "🔊";
        }
    },
    { once: true }
);

// 🔊 кнопка включить / выключить
musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    if (!userStarted) {
        widget.play();
        userStarted = true;
        isPlaying = true;
        musicBtn.textContent = "🔊";
        return;
    }

    if (isPlaying) {
        widget.pause();
        musicBtn.textContent = "🔇";
    } else {
        widget.play();
        musicBtn.textContent = "🔊";
    }

    isPlaying = !isPlaying;
});

// ======================
// 🎮 МИНИ ИГРА
// ======================

const gameWindow = document.getElementById("gameWindow") as HTMLElement;
const backToFoldersFromGame = document.getElementById("backToFoldersFromGame") as HTMLElement;
const gameArea = document.getElementById("gameArea") as HTMLElement;
const scoreEl = document.getElementById("score") as HTMLElement;

const winScreen = document.getElementById("winScreen") as HTMLElement;
const restartBtn = document.getElementById("restartGame") as HTMLButtonElement;
const toFoldersFromWin = document.getElementById("toFoldersFromWin") as HTMLButtonElement;

let score = 0;
let gameInterval: number | null = null;

// открыть игру
const folder2 = document.getElementById("folder2") as HTMLElement;

folder2.addEventListener("click", () => {
    hideAll();
    gameWindow.classList.remove("hidden");
    startGame();
});

// назад к папкам из игры
backToFoldersFromGame.addEventListener("click", () => {
    hideAll();
    foldersWindow.classList.remove("hidden");
    stopGame();
    folder2.classList.add("viewed");
});

function startGame() {
    score = 0;
    scoreEl.textContent = "Очки: 0";
    winScreen.classList.add("hidden");

    gameInterval = window.setInterval(createFallingHeart, 800);
}

function stopGame() {
    if (gameInterval) {
        clearInterval(gameInterval);
        gameInterval = null;
    }
    gameArea.innerHTML = "";
}

function createFallingHeart() {
    const heart = document.createElement("div");
    heart.className = "falling-heart";
    heart.textContent = "💖";

    heart.style.left = Math.random() * 90 + "%";
    heart.style.animationDuration = Math.random() * 2 + 2 + "s";

    heart.addEventListener("click", () => {
        score++;
        scoreEl.textContent = "Очки: " + score;
        heart.remove();

        if (score >= 10) {
            stopGame();
            winScreen.classList.remove("hidden");
        }
    });

    gameArea.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// 🔁 Играть ещё
restartBtn.addEventListener("click", () => {
    winScreen.classList.add("hidden");
    startGame();
});

// 📁 К папкам с экрана победы
toFoldersFromWin.addEventListener("click", () => {
    hideAll();
    winScreen.classList.add("hidden");
    foldersWindow.classList.remove("hidden");
    stopGame();
    folder2.classList.add("viewed");
});
// ======================
// 🎬 ВИДЕО СЮРПРИЗ
// ======================

const folder3 = document.getElementById("folder3") as HTMLElement;
const videoWindow = document.getElementById("videoWindow") as HTMLElement;
const backToFoldersFromVideo = document.getElementById("backToFoldersFromVideo") as HTMLElement;

const loveVideo = document.getElementById("loveVideo") as HTMLVideoElement;
loveVideo.volume = 0.3;

// 🎬 когда видео запускается
loveVideo.addEventListener("play", () => {
    // запоминаем играла ли музыка
    if (isPlaying) {
        musicWasPlayingBeforeVideo = true;
        widget.pause();
        isPlaying = false;
    }
});

// 🎬 открыть видео
folder3.addEventListener("click", () => {
    hideAll();
    videoWindow.classList.remove("hidden");

    loveVideo.currentTime = 0;
    loveVideo.play();

    folder3.classList.add("viewed");
});

// 🎬 назад к папкам
backToFoldersFromVideo.addEventListener("click", () => {
    hideAll();
    foldersWindow.classList.remove("hidden");

    loveVideo.pause();

    // возвращаем музыку если она играла
    if (musicWasPlayingBeforeVideo) {
        widget.play();
        isPlaying = true;
        musicWasPlayingBeforeVideo = false;
    }
});

// ======================
// 🌸 СЮРПРИЗ 4 — ЦВЕТЫ
// ======================

const folder4 = document.getElementById("folder4") as HTMLElement;

const flowersWindow = document.getElementById("flowersWindow") as HTMLElement;
const backToFoldersFromFlowers = document.getElementById("backToFoldersFromFlowers") as HTMLElement;
const flowersTextEl = document.getElementById("flowersText") as HTMLElement;

// ТЕКСТ (ПОТОМ ЗАМЕНИШЬ)
const flowersText = `
С Днём влюблённых, милая. Это первый раз, когда я встречаю этот праздник, находясь в отношениях, и я безумно рад, что он проходит именно с тобой. Я очень тебя люблю — все твои черты, твою внешность, твою улыбку, твой характер — всю тебя такой, какая ты есть.

Я очень ценю всё, что ты для меня делаешь. Рядом с тобой я чувствую себя счастливым и по-настоящему в комфорте.

Мне жаль, что наше первое совместное 14 февраля совпало с непростым периодом в моей жизни. Возможно, это отражается на моём поведении и праздничном настроении — прости меня за это. Мне немного грустно от мысли, что этот день для меня может быть не самым радостным. Но кто знает, возможно, со временем всё будет иначе.

В любом случае я очень рад, что ты сейчас рядом со мной и поддерживаешь меня. Я бесконечно это ценю — без тебя мне было бы намного сложнее.

Именно поэтому мне захотелось сделать для тебя что-то особенное — вот такую маленькую валентинку-сайт. Надеюсь, она тебе понравилась.

Очень люблю тебя ❤️
`;

let flowersIndex = 0;
let flowersInterval: number | null = null;

// ПЕЧАТЬ ТЕКСТА
function startFlowersTyping() {
    if (flowersInterval) clearInterval(flowersInterval);

    flowersTextEl.innerHTML = "";
    flowersIndex = 0;

    flowersInterval = window.setInterval(() => {

        flowersTextEl.innerHTML += flowersText[flowersIndex];
        flowersIndex++;

        // 🔥 автоскролл вниз
        flowersTextEl.scrollTop = flowersTextEl.scrollHeight;

        if (flowersIndex >= flowersText.length) {
            clearInterval(flowersInterval!);
            flowersInterval = null;
        }

    }, 40);
}


// ОТКРЫТЬ
folder4.addEventListener("click", () => {
    hideAll();
    flowersWindow.classList.remove("hidden");
    startFlowersTyping();
});

// НАЗАД
backToFoldersFromFlowers.addEventListener("click", () => {
    hideAll();
    foldersWindow.classList.remove("hidden");
    folder4.classList.add("viewed");
});

