
"use strict";

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selected = document.getElementById(id);

  if (selected) {
    selected.classList.add("active");
    window.scrollTo(0, 0);
  }
}

const reasons = [
"You make ordinary days feel special.",
"Your smile can turn my whole day around.",
"You make me feel heard.",
"I love how we keep learning about each other.",
"You are someone I can cheer for.",
"You make me believe in beautiful beginnings.",
"I love our little conversations.",
"You remind me that love takes understanding.",
"You make me want to grow.",
"You are my favourite notification.",
"I love how you can make me smile.",
"You have your own special place in my heart.",
"I love sharing little moments with you.",
"You make distance feel a little smaller.",
"I am proud of the person you are becoming.",
"You inspire me to be more patient.",
"I love the memories we are making.",
"You make simple things meaningful.",
"I want to celebrate your wins.",
"I want to support your dreams.",
"You are important to me.",
"I love learning your little habits.",
"You make me laugh in your own way.",
"I appreciate the effort you make.",
"You are one of a kind to me.",
"I love how we can keep growing together.",
"You make me look forward to tomorrow.",
"I am grateful our paths crossed.",
"I hope you always feel valued.",
"I wish you peace on difficult days.",
"I wish you courage for every challenge.",
"I hope your hard work brings you success.",
"I want to see you achieve your dreams.",
"You deserve kindness and happiness.",
"I love the little things that are just us.",
"You make memories feel precious.",
"I am thankful for your presence.",
"I hope we never stop understanding each other.",
"I will always wish good things for you.",
"You deserve to feel celebrated.",
"I love having someone to make plans with.",
"You bring sweetness into my life.",
"I am grateful for every lesson we learn.",
"I hope this year is gentle with you.",
"I hope you stay healthy and happy.",
"I believe in your potential.",
"You make my world feel warmer.",
"I love that there is always more to learn about you.",
"You are today's birthday star.",
"And my 50th reason: simply because you are YOU. ♡"
];

const grid = document.getElementById("starGrid");

reasons.forEach((reason, index) => {
  const star = document.createElement("button");
  star.className = "star";
  star.type = "button";
  star.textContent = "☆";
  star.setAttribute("aria-label", "Open reason " + (index + 1));

  star.addEventListener("click", () => {
    document.getElementById("reason").textContent = reason;

    document.querySelectorAll(".star").forEach(item => {
      item.classList.remove("open");
      item.textContent = "☆";
    });

    star.classList.add("open");
    star.textContent = "★";
  });

  grid.appendChild(star);
});

function openDoor() {
  document.getElementById("door").classList.add("open");
  document.getElementById("family").classList.add("show");

  const button = document.getElementById("doorButton");
  button.textContent = "YOUR SURPRISE IS OPEN ♡";
  button.disabled = true;
}
