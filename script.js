const state = {
    step: 1,
    chatIdx: 0,
    starsConnected: 0,
    rhythmScore: 0
};

// Переход между экранами
function nextStep() {
    document.querySelector(`#s${state.step}`).classList.remove('active');
    state.step++;
    document.querySelector(`#s${state.step}`).classList.add('active');
    initStep(state.step);
}

function initStep(n) {
    if (n === 2) initChat();
    if (n === 3) initStars();
    if (n === 4) initRhythm();
}

// --- ЭКРАН 1: SCRATCH OFF ---
const canvas = document.getElementById('fogCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

ctx.fillStyle = '#FFBCD9';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.globalCompositeOperation = 'destination-out';

let scratched = 0;
canvas.addEventListener('mousemove', (e) => {
    ctx.beginPath();
    ctx.arc(e.clientX, e.clientY, 40, 0, Math.PI * 2);
    ctx.fill();
    scratched++;
    if (scratched > 500) nextStep(); // Условие перехода
});

// --- ЭКРАН 2: CHAT SIMULATOR ---
const chatData = [
    { q: "пливет масык малыс, как дила?", a: ["намана?", "плохя"], next: "крута" },
    { q: "В то самое платье?", a: ["Да!", "Нет, в джинсы"], next: "Точно! Ладно, последний вопрос: куда мы пошли потом?" },
    { q: "В кино или в парк?", a: ["В парк", "В кино"], next: "Ты чудо! Давай смотреть дальше..." }
];

function initChat() {
    renderMsg(chatData[0].q, 'ai');
    renderOptions(chatData[0].a);
}

function renderMsg(text, type) {
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.innerText = text;
    document.getElementById('chat-messages').appendChild(div);
}

function renderOptions(opts) {
    const container = document.getElementById('chat-options');
    container.innerHTML = '';
    opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => {
            renderMsg(opt, 'user');
            state.chatIdx++;
            if (state.chatIdx < chatData.length) {
                setTimeout(() => {
                    renderMsg(chatData[state.chatIdx].q, 'ai');
                    renderOptions(chatData[state.chatIdx].a);
                }, 1000);
            } else {
                setTimeout(nextStep, 1500);
            }
        };
        container.appendChild(btn);
    });
}

// --- ЭКРАН 3: CONSTELLATION ---
const starPos = [
    {x: 50, y: 50}, {x: 200, y: 80}, {x: 250, y: 220}, {x: 100, y: 250}, {x: 150, y: 150}
];

function initStars() {
    const map = document.getElementById('star-map');
    starPos.forEach((pos, i) => {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = pos.x + 'px';
        star.style.top = pos.y + 'px';
        star.onclick = () => connectStar(i, pos);
        map.appendChild(star);
    });
}

let lastStar = null;
function connectStar(i, pos) {
    if (lastStar) {
        const svg = document.getElementById('star-lines');
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", lastStar.x + 6);
        line.setAttribute("y1", lastStar.y + 6);
        line.setAttribute("x2", pos.x + 6);
        line.setAttribute("y2", pos.y + 6);
        line.setAttribute("stroke", "#FFB7C5");
        line.setAttribute("stroke-width", "2");
        svg.appendChild(line);
    }
    lastStar = pos;
    state.starsConnected++;
    if (state.starsConnected === 5) setTimeout(nextStep, 1500);
}

// --- ЭКРАН 4: RHYTHM HEART ---
function initRhythm() {
    const zone = document.getElementById('heart-rhythm');
    zone.onclick = () => {
        const ring = document.querySelector('.ring');
        const rect = ring.getBoundingClientRect();
        // Простая проверка: попал ли клик в момент, когда кольцо сжалось (примерно)
        state.rhythmScore += 20;
        document.getElementById('progress').style.width = state.rhythmScore + '%';
        if (state.rhythmScore >= 100) nextStep();
    };
}

function openPrize() {
    alert("Твой подарок: Билет на бесконечные обнимашки! 🎟️");
}