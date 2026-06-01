// Mengambil elemen HTML
const giftBox = document.getElementById("gift-box");
const welcomeScreen = document.getElementById("welcome-screen");
const wishScreen = document.getElementById("wish-screen");
const birthdaySong = document.getElementById("birthday-song"); // Pemutar musik

const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentSlide = 0;

// 1. Logika Klik Kado: Menyalakan Lagu Lokal + Pindah Halaman Ucapan
giftBox.addEventListener("click", () => {
  // Memutar file lagu lokal Anda
  birthdaySong.play().catch((error) => {
    console.log(
      "Pemutaran lagu otomatis tertahan sistem keamanan browser:",
      error,
    );
  });

  // Memberikan efek kado mengecil sebelum menghilang
  giftBox.style.animation = "scaleUp 0.3s reverse";

  setTimeout(() => {
    welcomeScreen.classList.remove("active");
    wishScreen.classList.add("active");
  }, 300);
});

// 2. Logika Navigasi Slide Ucapan (3 Slide)
function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  currentSlide = index;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }

  slides[currentSlide].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

prevBtn.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});
