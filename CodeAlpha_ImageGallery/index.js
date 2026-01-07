// ================= SELECT ELEMENTS =================
const filterButtons = document.querySelectorAll(".filter-buttons button");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close-btn");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

let currentIndex = 0;

// ================= PAGE LOAD ANIMATION =================
window.addEventListener("DOMContentLoaded", () => {
  gsap.from(".gallery-item", {
    opacity: 0,
    scale: 0.96,
    duration: 0.6,
    ease: "power2.out"
  });
});

// ================= FILTER LOGIC =================
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    galleryItems.forEach(item => {
      if (filter === "all" || item.dataset.category === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });

    gsap.from(".gallery-item:not([style*='none'])", {
      opacity: 0,
      y: 30,
      stagger: 0.06,
      duration: 0.6
    });
  });
});

// ================= LIGHTBOX OPEN =================
galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    const visibleItems = [...galleryItems].filter(
      i => i.style.display !== "none"
    );

    currentIndex = visibleItems.indexOf(item);
    lightboxImg.src = item.querySelector("img").src;
    lightbox.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

nextBtn.addEventListener("click", () => {
  const visibleItems = [...galleryItems].filter(
    i => i.style.display !== "none"
  );

  currentIndex = (currentIndex + 1) % visibleItems.length;
  lightboxImg.src =
    visibleItems[currentIndex].querySelector("img").src;
});

prevBtn.addEventListener("click", () => {
  const visibleItems = [...galleryItems].filter(
    i => i.style.display !== "none"
  );

  currentIndex =
    (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  lightboxImg.src =
    visibleItems[currentIndex].querySelector("img").src;
});

// ================= KEYBOARD =================
document.addEventListener("keydown", e => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "Escape") closeBtn.click();
  }
});
