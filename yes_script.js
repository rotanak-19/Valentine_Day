function showLove() {
    document.getElementById("secretMessage").innerText =
        "I can't wait for our date ❤️✨";
}

/* Floating hearts generator */
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("span");
    heart.innerText = "❤️";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);
