const screen1 = document.getElementById('screen-1');
const screen2 = document.getElementById('screen-2');
const screen3 = document.getElementById('screen-3');
const screen4 = document.getElementById('screen-4');
const screen5 = document.getElementById('screen-5');

const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const heartsContainer = document.getElementById('hearts-container');

const openEnvelopeBtn = document.getElementById('open-envelope-btn');
const openLetterTextBtn = document.getElementById('open-letter-text-btn');
const nextLetterBtn = document.getElementById('next-letter-btn');
const closeLetter1 = document.getElementById('close-letter-1');
const restartBtn = document.getElementById('restart-btn');

const noButtonTexts = [
    "မဆိုးပါနဲ့တော့ 🥺",
    "မဆိုးဘူး 🥰",
    "မဆိုးပါနဲ့ဆို 🥺",
    "မဆိုးတော့ဘူးမလား ဟင် 🥺"
];

let clickCount = 0;

function spawnHearts(emojiList, count = 15) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerText = emojiList[Math.floor(Math.random() * emojiList.length)];
            
            heart.style.left = Math.random() * 90 + 5 + 'vw';
            const duration = Math.random() * 2 + 2.5;
            heart.style.animationDuration = duration + 's';
            heart.style.fontSize = (Math.random() * 14 + 18) + 'px';

            heartsContainer.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        }, i * 100);
    }
}

function showScreen(screenToShow) {
    [screen1, screen2, screen3, screen4, screen5].forEach(s => s.classList.add('hidden'));
    screenToShow.classList.remove('hidden');
}

yesBtn.addEventListener('click', () => {
    spawnHearts(['💔', '❤️', '🥺'], 10);

    if (clickCount < noButtonTexts.length) {
        noBtn.innerText = noButtonTexts[clickCount];
        const newScale = 1 + (clickCount + 1) * 0.15;
        noBtn.style.transform = `scale(${newScale})`;
        
        const yesScale = Math.max(0.5, 1 - (clickCount + 1) * 0.12);
        yesBtn.style.transform = `scale(${yesScale})`;
        
        clickCount++;
    } else {
        yesBtn.style.display = 'none';
        noBtn.style.transform = 'scale(1.2)';
    }
});

noBtn.addEventListener('click', () => {
    showScreen(screen2);
    spawnHearts(['💙', '🩵', '💖'], 35);

    setTimeout(() => {
        showScreen(screen3);
    }, 3500);
});

openEnvelopeBtn.addEventListener('click', () => showScreen(screen4));
openLetterTextBtn.addEventListener('click', () => showScreen(screen4));

nextLetterBtn.addEventListener('click', () => {
    showScreen(screen5);
    spawnHearts(['💙', '✨'], 15);
});

function resetAll() {
    clickCount = 0;
    yesBtn.style.display = 'inline-block';
    yesBtn.style.transform = 'scale(1)';
    noBtn.style.transform = 'scale(1)';
    noBtn.innerText = 'မဆိုးတော့ဘူး';
    showScreen(screen1);
}

closeLetter1.addEventListener('click', resetAll);
restartBtn.addEventListener('click', resetAll);
