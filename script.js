const loveDate = new Date('2024-11-24T00:00:00'); 
const fullText = "From the very first moment I saw you, my life began to change. You became my smile, my peace, and my entire world. <br><br> As long as I am here, I will love only you… forever. ❤️";

let isMusicPlaying = false;

function toggleMusic() {
    const music = document.getElementById('music');
    const icon = document.getElementById('music-icon');
    if (isMusicPlaying) {
        music.pause();
        icon.innerText = "🔇";
    } else {
        music.play();
        icon.innerText = "🎵";
    }
    isMusicPlaying = !isMusicPlaying;
}

function startExperience() {
    const music = document.getElementById('music');
    music.play();
    isMusicPlaying = true;
    document.getElementById('hero').style.display = 'none';

    showSection('story', 500);
    setTimeout(typeWriter, 1500);
    showSection('gallery', 4500);
    showSection('count', 6500);
    showSection('final', 8500);
}

function showSection(id, delay) {
    setTimeout(() => {
        const el = document.getElementById(id);
        el.classList.remove('hidden');
        el.classList.add('show');
    }, delay);
}

let i = 0;
function typeWriter() {
    const element = document.getElementById('typeText');
    if (i < fullText.length) {
        if (fullText.substr(i, 4) === "<br>") {
            element.innerHTML += "<br>";
            i += 4;
        } else {
            element.innerHTML += fullText.charAt(i);
            i++;
        }
        setTimeout(typeWriter, 50);
    }
}

setInterval(() => {
    const now = new Date();
    const diff = now - loveDate;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    document.getElementById('countdown').innerHTML = 
        `<div>${d} দিন <br> <span>${h} ঘণ্টা : ${m} মিনিট : ${s} সেকেন্ড</span></div>`;
}, 1000);

function moveNo(btn) {
    btn.style.position = 'fixed';
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

// এই ফাংশনটি পপআপে ভিডিও দেখাবে
function showLove() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4b7d', '#ff2e63', '#ffffff']
    });

    Swal.fire({
        title: 'I Knew You’d Say Yes! ❤️',
        html: `
            <div style="margin-top: 15px;">
                <video autoplay loop muted playsinline style="width: 100%; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                    <source src="image/WhatsApp Video 2026-02-11 at 8.50.28 PM.mp4" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
                <p style="margin-top: 15px; font-weight: 600; font-family: 'Poppins', sans-serif;">I love you more than words can express! 💖</p>
            </div>
        `,
        confirmButtonColor: '#ff4b7d',
        confirmButtonText: 'Together Forever 💍'
    });
}

setInterval(() => {
    const heart = document.createElement('span');
    heart.innerText = ['❤️', '💖', '💕', '🌸', '✨'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.getElementById('hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}, 400);