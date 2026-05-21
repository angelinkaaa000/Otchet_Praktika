  
/* ---------- КАРТИНКИ ---------- */

const images = [
    "images/Слайд1.JPG",
        "images/Слайд2.JPG",
        "images/Слайд3.JPG",
        "images/Слайд4.JPG",
        "images/Слайд5.JPG",
        "images/Слайд6.JPG",
        "images/Слайд7.JPG",
        "images/Слайд8.JPG",
        "images/Слайд9.JPG",
        "images/Слайд10.JPG",
        "images/Слайд11.JPG",
        "images/Слайд12.JPG",
        "images/Слайд13.JPG"
];

/* ---------- LIGHTBOX ---------- */

let currentSlide = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

function openLightbox(index) {

    currentSlide = index;

    lightboxImg.src = images[currentSlide];

    lightbox.style.display = "flex";

    document.body.style.overflow = "hidden";
}

function closeLightbox() {

    lightbox.style.display = "none";

    document.body.style.overflow = "auto";
}

/* ---------- СЛАЙДЕР ---------- */

const slides = document.querySelectorAll(".slide");

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

function changeSlide(direction) {

    currentSlide += direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

    /* Обновление lightbox */

    if (lightbox.style.display === "flex") {
        lightboxImg.src = images[currentSlide];
    }
}

/* ---------- АВТОПЕРЕКЛЮЧЕНИЕ ---------- */

/* Автоперелистывание только верхнего слайдера */

setInterval(() => {

    if (lightbox.style.display !== "flex") {
        changeSlide(1);
    }

}, 3000);

/* ---------- ЗАКРЫТИЕ LIGHTBOX ---------- */

lightbox.addEventListener("click", function(e) {

    if (e.target === lightbox) {
        closeLightbox();
    }
});

/* ---------- КЛАВИАТУРА ---------- */

document.addEventListener("keydown", function(e) {

    if (lightbox.style.display === "flex") {

        if (e.key === "Escape") {
            closeLightbox();
        }

        if (e.key === "ArrowRight") {
            changeSlide(1);
        }

        if (e.key === "ArrowLeft") {
            changeSlide(-1);
        }
    }
});