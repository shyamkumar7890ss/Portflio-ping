// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.querySelector("ul").classList.toggle("active");
});

// Dark mode toggle
const darkToggle = document.getElementById("darkToggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  darkToggle.textContent = "☀️";
}

darkToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  darkToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// ScrollReveal animations
ScrollReveal().reveal(".hero-content, .section-title, .service-card, .portfolio-item, .team-card", {
  delay: 100,
  distance: "50px",
  origin: "bottom",
  duration: 1000,
  interval: 100,
  easing: "ease-out"
});
// Looping typing animation
// Looping typing animation with text fade-in + slide
const typingElement = document.getElementById("typing");
const phrases = ["WEPING", "Innovative Solutions", "Digital Excellence"];
let phraseIndex = 0;
let letterIndex = 0;
let typingSpeed = 150;
let erasingSpeed = 100;
let delayBetweenPhrases = 1500;

function type() {
  typingElement.classList.add("show"); // add fade-in + slide
  if (letterIndex < phrases[phraseIndex].length) {
    typingElement.textContent += phrases[phraseIndex].charAt(letterIndex);
    letterIndex++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetweenPhrases);
  }
}

function erase() {
  if (letterIndex > 0) {
    typingElement.textContent = phrases[phraseIndex].substring(0, letterIndex - 1);
    letterIndex--;
    setTimeout(erase, erasingSpeed);
  } else {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingElement.classList.remove("show"); // hide before typing next
    setTimeout(type, typingSpeed + 200);
  }
}

// Start typing on load
document.addEventListener("DOMContentLoaded", function() {
  if (phrases.length) setTimeout(type, 500);
});
