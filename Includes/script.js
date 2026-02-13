// NAvbar Stick Start

window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("fixed-top", "shadow-sm");
  } else {
    navbar.classList.remove("fixed-top", "shadow-sm");
  }
});
// Navbar Stick Ends

// Swiper Js Hero Section Start
var swiper = new Swiper(".mySwiper", {
  cssMode: true,
  loop: true, // Enable looping
  autoplay: {
    delay: 3000, // Time in milliseconds between slides (3 seconds)
    disableOnInteraction: false, // Keep autoplay running even after user interactions
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  mousewheel: true,
  keyboard: true,
});

// Swiper Js Hero Section Ends


// Gallery Start
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close-btn");

    // Apply to all images with class 'gallery-img'
    document.querySelectorAll(".gallery-img").forEach(img => {
        img.addEventListener("click", () => {
            modal.style.display = "flex";
            modalImg.src = img.src;
            modalImg.alt = img.alt;
        });
    });

    closeBtn.onclick = () => {
        modal.style.display = "none";
    };

    // Close on outside click
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    };
// Gallery Ends


