const countdownDate = new Date().getTime() + 10000;

setTimeout(() => {
    document.getElementById("screen1").classList.remove("active");
    document.getElementById("screen2").classList.add("active");
}, 3000);

const interval = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    document.getElementById("days").innerHTML = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerHTML = Math.floor((distance / (1000 * 60 * 60)) % 24);
    document.getElementById("minutes").innerHTML = Math.floor((distance / (1000 * 60)) % 60);
    document.getElementById("seconds").innerHTML = Math.floor((distance / 1000) % 60);

    if (distance < 0) {
        clearInterval(interval);
        document.getElementById("screen2").classList.remove("active");
        document.getElementById("screen3").classList.add("active");

        for (let i = 0; i < 40; i++) {
            const confetti = document.createElement("div");
            confetti.classList.add("confetti");
            confetti.style.left = Math.random() * 100 + "vw";
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 70%)`;
            confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 6000);
        }
    }
}, 1000);

function openCard() {
    document.getElementById("tabs").style.display = "block";
    document.getElementById("bgMusic").play();
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });
    document.getElementById(tabId).style.display = 'block';
}
