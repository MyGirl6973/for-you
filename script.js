// Cinematic intro timing
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
    document.getElementById("start").style.display = "block";
  }, 3000);
});
let current = 0;
const slides = document.querySelectorAll(".slide");
let userName = "";

// Images array
const images = [
  "images/1.jpg",
  "images/2.jpg",
  "images/3.jpg",
  "images/4.jpg"
];

let imgIndex = 0;

// Ask name
async function askName() {
  const { value: name } = await Swal.fire({
    title: "Your Name? 💖",
    input: "text",
    confirmButtonText: "Continue",
  });

  userName = name || "Cutie";
  document.getElementById("name").innerText = userName;

  document.getElementById("start").style.display = "none";
  document.getElementById("slider").style.display = "block";
}

// Slide logic
document.addEventListener("click", () => {
  if (document.getElementById("slider").style.display === "block") {
    slides[current].classList.remove("active");
    current++;

    if (current < slides.length) {
      slides[current].classList.add("active");
    } else {
      showFinal();
    }
  }
});

// Final screen
function showFinal() {
  document.getElementById("slider").style.display = "none";
  document.getElementById("final").style.display = "block";

  new TypeIt("#typing", {
    speed: 50
  })
  .type(`Hey ${userName}... 💖`)
  .pause(800)
  .break()
  .type("These moments with you mean everything 🫶")
  .pause(800)
  .break()
  .type("Will you be mine forever? 💍")
  .go();

  startSlideshow();
  startHearts();
}

// Slideshow
function startSlideshow() {
  setInterval(() => {
    imgIndex = (imgIndex + 1) % images.length;
    document.getElementById("slideImg").src = images[imgIndex];
  }, 2000);
}

// Hearts
function startHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "falling";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }, 300);
}

// YES button
document.getElementById("yesBtn").onclick = () => {
  Swal.fire("Yay! 💖", "You just made me the happiest person 😭❤️");
};

// NO button (runs away 😆)
document.getElementById("noBtn").onmouseover = () => {
  const btn = document.getElementById("noBtn");
  btn.style.position = "absolute";
  btn.style.top = Math.random() * 80 + "%";
  btn.style.left = Math.random() * 80 + "%";
};
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("intro").style.display = "none";
    document.getElementById("start").style.display = "block";
  }, 3000);
});