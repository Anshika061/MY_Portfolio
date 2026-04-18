// Typing
const words = ["Data Analyst", "ML Developer"];
let i = 0, j = 0, current = "", isDeleting = false;

function type() {
  if (i < words.length) {
    if (!isDeleting) {
      current = words[i].substring(0, j++);
    } else {
      current = words[i].substring(0, j--);
    }

    document.getElementById("typing").innerHTML = current;

    if (j == words[i].length) isDeleting = true;
    if (j == 0 && isDeleting) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  }
  setTimeout(type, 100);
}
type();


// Scroll animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".fade").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});


// Particles
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    move: { speed: 2 }
  }
});