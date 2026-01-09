const birthday = new Date("2026-01-10 03:35:10").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = birthday - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
  if (distance <= 0) {
  clearInterval();
launchFireworks();

  document.getElementById("countdown").style.display = "none";
  document.querySelector(".note").style.display = "none";

  startBirthdaySequence();
}

}, 1000);
const text = "Since i dont know if i will be there till your brithday or not i coded this for you bhalu and i also took a little bit of help from internet.";
let index = 0;

function typeWriter() {
  if (index < text.length) {
    document.getElementById("message").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 60);
  }
}

setTimeout(typeWriter, 1800);


setTimeout(() => {
  document.getElementById("intro").style.display = "none";

  const main = document.querySelector(".container");
  main.classList.remove("hidden");
  main.classList.add("fade-in");

}, 2000); // bear stays for 2.5 seconds

const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.innerText = "⏸ Pause music";
  } else {
    music.pause();
    musicBtn.innerText = "▶ Play music";
  }
});

function startBirthdaySequence() {
  const cakeScene = document.getElementById("cake-scene");
  const candles = document.querySelector(".candles");
  const cake = document.querySelector(".cake");
  const finalText = document.getElementById("final-text");

  cakeScene.classList.remove("hidden");

  // 2 seconds → blow candles
  setTimeout(() => {
    candles.classList.add("blow-out");
  }, 2000);

  // 4 seconds → cut cake
  setTimeout(() => {
    cake.classList.add("cut");
  }, 4000);

  // 5.5 seconds → show birthday text
  setTimeout(() => {
    finalText.style.display = "block";
  }, 5500);
}

function launchFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      life: 100,
      color: `hsl(${Math.random() * 360}, 100%, 70%)`
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
    });

    particles = particles.filter(p => p.life > 0);
    if (particles.length) requestAnimationFrame(animate);
  }

  animate();
}

