
function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

const reasons = [
  "I love how you can be such a gentleman.",
  "I love your cute sideee.",
  "I love how caring you can be.",
  "I love your little jealous moments.",
  "I love your personality.",
  "I love how you make ordinary moments special.",
  "I love how you try your best.",
  "I love your smile.",
  "I love your sense of humour.",
  "I love how you make me laugh.",
  "I love how you listen.",
  "I love your thoughtful side.",
  "I love your kindness.",
  "I love how you care.",
  "I love your determination.",
  "I love your dreams.",
  "I love your ambition.",
  "I love how you keep learning.",
  "I love your silly moments.",
  "I love your soft side.",
  "I love how protective you can be.",
  "I love your honesty.",
  "I love the memories we've made.",
  "I love our conversations.",
  "I love our little jokes.",
  "I love how you encourage me.",
  "I love how you make me feel appreciated.",
  "I love your patience.",
  "I love how you keep going.",
  "I love your confidence.",
  "I love your cute expressions.",
  "I love your caring messages.",
  "I love how you make me feel heard.",
  "I love your respectful side.",
  "I love your little habits.",
  "I love how you celebrate little wins.",
  "I love your curiosity.",
  "I love your strength.",
  "I love your dedication.",
  "I love our meaningful memories.",
  "I love your playful side.",
  "I love your warm heart.",
  "I love how you think about the future.",
  "I love the way you are yourself.",
  "I love how you make me smile.",
  "I love your effort.",
  "I love your individuality.",
  "I love the person you're becoming.",
  "I love all the little things that make you YOU.",
  "And after all these 50 stars, my favourite reason is still simple: you're Arruu, and there's nobody quite like youuu."
];

const grid = document.getElementById("starGrid");
let opened = 0;

reasons.forEach((reason, index) => {
  const star = document.createElement("button");
  star.className = "star";
  star.textContent = "★";

  star.onclick = function() {
    if (star.classList.contains("opened")) return;

    star.classList.add("opened");
    star.textContent = "♡";
    opened++;

    document.getElementById("counter").textContent =
      opened + " / 50 stars opened";

    document.getElementById("starMessage").textContent =
      "⭐ " + reason;
  };

  grid.appendChild(star);
});

function celebrate() {
  document.getElementById("celebration").textContent =
    "🎉 👏 🎊 CONGRATULATIONS, ARRUU BABYYY! 🎊 👏 🎉";
}

function openDoor() {
  document.getElementById("door").classList.add("hidden");
  document.getElementById("doorButton").classList.add("hidden");
  document.getElementById("future").classList.remove("hidden");
}

function fireworks() {
  document.getElementById("lastWish").textContent =
    "HAPPY BIRTHDAYYYY, ARRUU BABYYY!!! 💗🎂";

  document.getElementById("fireworks").textContent =
    "🎆 ✨ 🎉 🎇 ✨ 🎊 🎆";
}

function sound(type) {
  const AudioContext =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) return;

  const audio = new AudioContext();

  const notes = {
    laugh: [660, 880, 740, 990],
    fight: [440, 390, 470, 410],
    clap: [700, 700, 700],
    sparkle: [880, 1175, 1480, 1760]
  };

  notes[type].forEach((frequency, i) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gain.gain.setValueAtTime(0.08, audio.currentTime + i * 0.16);
    gain.gain.exponentialRampToValueAtTime(
      0.001, audio.currentTime + i * 0.16 + 0.13
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(audio.currentTime + i * 0.16);
    oscillator.stop(audio.currentTime + i * 0.16 + 0.14);
  });
}
