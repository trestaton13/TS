const heroImg = document.getElementById("hero-img");

const slides = [
    "Portfolio/Photography_Images/Studio_Photography/Kiara_Alex.jpg",
    "Portfolio/Graphic_images/Level_up_grill/Free_A4_Flyer_Mockup_1.jpg",
    "Portfolio/Photography_Images/Outside_Photography/balloon26.jpg",
    "Portfolio/Graphic_images/Sew_it_seams/TradeshowBooth.jpg",
    "Portfolio/Photography_Images/Product_photography/car close up copy.jpg",
    "Portfolio/Photography_Images/Studio_Photography/Kiara_violin.jpg"
];

let current = 0;

function showPhoto() {
    if (current >= slides.length) {
        current = 0;
    }
    if (current < 0) {
        current = slides.length - 1;
    }
    heroImg.src = slides[current];
}

// Auto-advance every 7 seconds
if (heroImg !== null) {
    setInterval(function () {
        current = current + 1;
        showPhoto();
    }, 7000);
}

// Next Arrow Button
    document.getElementById("next-img").addEventListener("click", function () {
        current = current + 1;
        showPhoto();
    });

    // Previous Arrow Button
    document.getElementById("prev-img").addEventListener("click", function () {
        current = current - 1;
        showPhoto();
    });
