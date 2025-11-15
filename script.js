/* -----------------------
   TYPING ANIMATION
------------------------*/

const text = [
    "Software Engineer",
    "Java Developer",
    "Full Stack Developer"
];

let index = 0;
let charIndex = 0;

function typeEffect() {
    const typingElement = document.getElementById("typing");

    if (charIndex < text[index].length) {
        typingElement.textContent += text[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 120);
    } else {
        setTimeout(eraseEffect, 1000);
    }
}

function eraseEffect() {
    const typingElement = document.getElementById("typing");

    if (charIndex > 0) {
        typingElement.textContent = text[index].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 60);
    } else {
        index = (index + 1) % text.length;
        setTimeout(typeEffect, 300);
    }
}

typeEffect();



/* -----------------------
   RESUME MODAL POPUP
------------------------*/

const modal = document.getElementById("resumeModal");
const openBtn = document.getElementById("openResume");
const closeBtn = document.querySelector(".close");

openBtn.onclick = () => {
    modal.style.display = "flex";
};

closeBtn.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
};



/* -----------------------
   FADE-UP SCROLL ANIMATION
------------------------*/

const fadeElements = document.querySelectorAll('.fade-up');

function fadeUpReveal() {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.style.animationPlayState = 'running';
        }
    });
}

window.addEventListener("scroll", fadeUpReveal);
window.addEventListener("load", fadeUpReveal);



/* -----------------------
   DARK MODE TOGGLE
------------------------*/

const toggleBtn = document.getElementById("darkModeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️";
}

toggleBtn.onclick = () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        toggleBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
};
