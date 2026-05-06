const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close nav menu when clicking on a link
const navItems = navLinks.querySelectorAll("a");
navItems.forEach(item => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Close nav menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove("active");
  }
});

// THEME TOGGLE (replace ONLY this part)
const toggle = document.getElementById("themeToggle");
const icon = toggle.querySelector("i");

// Load saved theme
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  icon.classList.remove("fa-moon");
  icon.classList.add("fa-sun");
} else {
  icon.classList.add("fa-moon");
}

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    localStorage.setItem("theme", "dark");
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});

//IMAGE SLIDER
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");
  const slides = document.querySelectorAll(".slide");

  let index = 0;

  function autoSlide() {
    index++;

    slider.style.transition = "transform 0.8s ease-in-out";
    slider.style.transform = `translateX(-${index * 100}%)`;

    // When we reach the duplicate slide
    if (index === slides.length - 1) {
      setTimeout(() => {
        slider.style.transition = "none";
        slider.style.transform = "translateX(0)";
        index = 0;
      }, 800);
    }
  }

  setInterval(autoSlide, 4000); // every 4seconds
});

