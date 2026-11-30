const screens = [...document.querySelectorAll(".screen")];
let current = "welcome";
let progress = 0;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  current = id;
  window.scrollTo({top: 0, behavior: "smooth"});
  progress++;
}
document.getElementById("beginBtn").addEventListener("click", () => showScreen("compliments"));

const compliments = [
  "Your smile probably has its own fan club. I'm just saying.",
  "You make being effortlessly lovely look suspiciously easy.",
  "If kindness had a face, it might look a little like you.",
  "You have the kind of energy that makes a room feel warmer.",
  "Your laugh deserves to be on someone's favourite playlist.",
  "You are proof that the little things can be the loveliest things.",
  "Some people are sunshine. You seem to have brought your own.",
  "You make ordinary moments feel a bit more magical.",
  "Your presence is a pretty excellent plot twist in any day.",
  "You have a rare talent for making people smile without even trying.",
  "You are a lovely reminder that good things still happen unexpectedly.",
  "The world could use a few more people with your kind of sparkle.",
  "You are equal parts charming, thoughtful, and wonderfully you.",
  "If there were awards for being a delight, you'd need a bigger shelf.",
  "You deserve a day as lovely as the feeling you leave behind."
];
let lastCompliment = -1;
document.getElementById("complimentBtn").addEventListener("click", () => {
  let index;
  do { index = Math.floor(Math.random() * compliments.length); } while (index === lastCompliment);
  lastCompliment = index;
  const el = document.getElementById("complimentText");
  el.style.opacity = "0";
  setTimeout(() => { el.textContent = compliments[index]; el.style.opacity = "1"; }, 180);
});

document.querySelectorAll(".next-btn").forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.next));
});

const answers = document.querySelectorAll(".answer");
const result = document.getElementById("quizResult");
answers.forEach(answer => answer.addEventListener("click", () => {
  answers.forEach(a => a.classList.remove("selected"));
  answer.classList.add("selected");
  const replies = [
    "Excellent choice. The research team is smiling approvingly. 😌",
    "A dramatic soundtrack? We respect the main-character energy. 🎬",
    "A song on repeat? Honestly, relatable. No further questions. 🎧"
  ];
  result.textContent = replies[[...answers].indexOf(answer)];
  result.classList.remove("hidden");
}));

const envelope = document.getElementById("envelope");
const letterMessage = document.getElementById("letterMessage");
function openLetter() {
  envelope.classList.add("open");
  letterMessage.classList.remove("hidden");
  document.getElementById("openLetterBtn").textContent = "A little note, just for me 💗";
}
envelope.addEventListener("click", openLetter);
envelope.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); }});
document.getElementById("openLetterBtn").addEventListener("click", openLetter);
document.getElementById("replayBtn").addEventListener("click", () => {
  envelope.classList.remove("open");
  letterMessage.classList.add("hidden");
  result.classList.add("hidden");
  answers.forEach(a => a.classList.remove("selected"));
  showScreen("welcome");
});

// Gentle floating hearts and sparkles.
const field = document.querySelector(".sparkle-field");
const symbols = ["♡", "✦", "·", "✧", "♥"];
for (let i = 0; i < 24; i++) {
  const item = document.createElement("span");
  item.className = "sparkle";
  item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  item.style.left = `${Math.random() * 100}%`;
  item.style.top = `${Math.random() * 100}%`;
  item.style.fontSize = `${10 + Math.random() * 15}px`;
  item.style.animationDuration = `${7 + Math.random() * 9}s`;
  item.style.animationDelay = `${Math.random() * 8}s`;
  field.appendChild(item);
}
