let attempts = 0;
let yesSize = 1;

function showMessage() {
  document.getElementById("box-1").classList.add("hidden");
  document.getElementById("box-2").classList.remove("hidden");
}

function noClick() {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const memeBox = document.getElementById("memeBox");
  const memeCat = document.getElementById("memeCat");
  const memesMessage = document.getElementById("memesMessage");
  const attemptsCount = document.getElementById("attempts-count");
  const box = document.getElementById("box-2");

  const gifUrls = [
  
    {
      url: null,
      message: null,
    },
    {
      url: "https://media1.tenor.com/m/U3no6l5qz7YAAAAC/shock-cat-shock.gif",
      message: "It was just a wrong click, right?",
    },

    {
      url: "https://media1.tenor.com/m/sQf0cT8G5soAAAAd/cat.gif",
      message: "You must be joking",
    },
    {
      url: "https://media.tenor.com/SuVGs-GL7RoAAAAi/shocked-shocked-cat.gif",
      message: "You don't love me anymore?",
    },
    {
      url: "https://media.tenor.com/c6nXyQmertAAAAAi/the-voices.gif",
      message: "You can't do this to me",
    },
    {
      url: "https://media1.tenor.com/m/14b3oQe1uw0AAAAd/cat-crying-cat.gif",
      message: "This can't be happening",
    },
    {
      url: "https://media1.tenor.com/m/cxTH4XWKUVIAAAAC/cat.gif",
      message: "...",
    },
    {
      url: "https://media1.tenor.com/m/fW6KOfqgqSQAAAAd/amma-cat-ts-js-pmo-icl.gif",
      message: "You're rude ",
    },
    {
      url: "https://media1.tenor.com/m/5E08lV96ikAAAAAd/sillycat.gif",
      message: "You have no choice!!HAHAHA",
    },
  ];

  attempts++;

  attemptsCount.textContent = "Attempts: " + attempts;

  memeBox.classList.remove("hidden");

  memeCat.src = gifUrls[attempts]["url"];
  memesMessage.textContent = gifUrls[attempts]["message"];

  console.log(gifUrls[attempts]["message"]);

  yesSize += 0.2;
  yesBtn.style.transform = `scale(${yesSize})`;

  // Make it absolute AFTER first click
  noBtn.style.position = "absolute";

  // Get box dimensions
  const boxWidth = box.clientWidth;
  const boxHeight = box.clientHeight;

  // Get button dimensions
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  // Calculate random position inside the box - FIXED to prevent overflow
  const randomLeft = Math.random() * (boxWidth - btnWidth);
  const randomTop = Math.random() * (boxHeight - btnHeight);

  noBtn.style.left = randomLeft + "px";
  noBtn.style.top = randomTop + "px";

  if (attempts >= 8) {
    noBtn.style.display = "none";
    attemptsCount.textContent = "You have no choice now 😁😁😁😙";
  }
}

document.getElementById("yesBtn").addEventListener("click", function () {
  document.getElementById("box-2").classList.add("hidden");
  document.getElementById("successBox").classList.remove("hidden");
  launchConfetti();
});

function launchConfetti() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.backgroundColor = [
      "#ff4d6d",
      "#ffbe0b",
      "#3a86ff",
      "#06d6a0",
    ][Math.floor(Math.random() * 4)];
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
}

function showFinalPage() {
  document.getElementById("successBox").classList.add("hidden");
  document.getElementById("finalPage").classList.remove("hidden");
  startHearts();
}

function startHearts() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatUp 4s linear forwards";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }
}
