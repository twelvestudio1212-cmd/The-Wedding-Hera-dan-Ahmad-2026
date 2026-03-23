// Fungsi Putar Musik
function playMusic() {
    let music = document.getElementById("wedding-music");
    music.play();
}

// Countdown Timer
const weddingDate = new Date("April 1, 2026 09:00:00").getTime();

const x = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("mins").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("secs").innerText = Math.floor((distance % (1000 * 60)) / 1000);

    if (distance < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "HARI BAHAGIA TELAH TIBA!";
    }
}, 1000);