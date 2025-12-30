function playMusic() {
  const music = document.getElementById("bgMusic");
  music.play();
}

/* Floating Hearts Generator */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

/* Create hearts continuously */
setInterval(createHeart, 500);

function openFolder(folder) {
  const text = document.getElementById("popup-text");
  const popup = document.getElementById("popup");

  if (folder === "one") {
    text.innerHTML = `
    <b>My cutie pookie 😘💘</b><br><br>
    When the clock struck 2026,  
    my heart whispered your name.  
    Loving you feels like the softest beginning  
    to every year of my life ✨
    `;
  }

  if (folder === "two") {
    text.innerHTML = `
    <b>My Promise</b><br><br>
    I promise to hold you in my prayers,  
    my thoughts, and my future.  
    Distance, time, or silence —  
    nothing can change us 🫶
    `;
  }

  if (folder === "three") {
    text.innerHTML = `
    <b>Our Story</b><br><br>
    New year, same hearts.  
    May 2026 bring us closer, stronger,  
    and wrapped in love every day ❤️🧿  
    <br><br>
    <b>— Yours always, Divyansh</b>
    `;
  }

  popup.style.display = "flex";
}

function closeFolder() {
  document.getElementById("popup").style.display = "none";
}