
/* =========================================
   LUMORA - PHOTOGRAPHY WEBSITE
   JAVASCRIPT
========================================= */


/* =========================================
   1. LOADING SCREEN
========================================= */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 1000);

});


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        const icon = menuIcon.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================
   4. GALLERY FILTER SYSTEM
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");

const galleryItems = document.querySelectorAll(".gallery-item");


filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove previous active class

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class

        this.classList.add("active");

        const filterValue = this.getAttribute("data-filter");


        galleryItems.forEach((item, index) => {

            const category = item.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {

                item.classList.remove("hide-item");

                item.style.animation = "none";

                void item.offsetWidth;

                item.style.animation = `galleryEnter 0.6s ease ${index * 0.05}s both`;

            } else {

                item.classList.add("hide-item");

            }

        });

    });

});


/* =========================================
   5. IMAGE LIGHTBOX
========================================= */

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-img");

const closeButton = document.getElementById("lightbox-close");

const nextButton = document.getElementById("lightbox-next");

const previousButton = document.getElementById("lightbox-prev");

let currentImageIndex = 0;


// Get all gallery images

function getVisibleImages() {

    return Array.from(galleryItems).filter(item => {

        return !item.classList.contains("hide-item");

    });

}


// Open image

function openLightbox(index) {

    const visibleImages = getVisibleImages();

    if (!visibleImages.length) return;

    currentImageIndex = index;

    const image = visibleImages[currentImageIndex].querySelector("img");

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


// Click gallery images

galleryItems.forEach(item => {

    item.addEventListener("click", function () {

        const visibleImages = getVisibleImages();

        const index = visibleImages.indexOf(this);

        openLightbox(index);

    });

});


// Close lightbox

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


closeButton.addEventListener("click", closeLightbox);


// Click outside image to close

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* =========================================
   6. NEXT IMAGE
========================================= */

nextButton.addEventListener("click", function (event) {

    event.stopPropagation();

    const visibleImages = getVisibleImages();

    if (!visibleImages.length) return;

    currentImageIndex++;

    if (currentImageIndex >= visibleImages.length) {

        currentImageIndex = 0;

    }

    openLightbox(currentImageIndex);

});


/* =========================================
   7. PREVIOUS IMAGE
========================================= */

previousButton.addEventListener("click", function (event) {

    event.stopPropagation();

    const visibleImages = getVisibleImages();

    if (!visibleImages.length) return;

    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex = visibleImages.length - 1;

    }

    openLightbox(currentImageIndex);

});


/* =========================================
   8. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        nextButton.click();

    }

    if (event.key === "ArrowLeft") {

        previousButton.click();

    }

});


/* =========================================
   9. ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll(".page");

const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const sectionId = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + sectionId) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});


sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =========================================
   10. NAVBAR SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.background = "rgba(5,5,5,0.97)";

        header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.3)";

    } else {

        header.style.background = "rgba(8,8,8,0.86)";

        header.style.boxShadow = "none";

    }

});


/* =========================================
   11. CATEGORY IMAGE ANIMATION
========================================= */

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

    card.addEventListener("mouseenter", function () {

        this.style.transition = "0.5s";

    });

});


/* =========================================
   12. SMOOTH PAGE NAVIGATION
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId.length > 1) {

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        }

    });

});


/* =========================================
   13. IMAGE LOADING EFFECT
========================================= */

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("load", function () {

        this.classList.add("image-loaded");

    });

    image.addEventListener("error", function () {

        this.style.background = "#222";

        this.alt = "Image unavailable";

    });

    if (image.complete && image.naturalWidth > 0) {

        image.classList.add("image-loaded");

    }

});


/* =========================================
   14. CONSOLE MESSAGE
========================================= */

console.log(
    "%c LUMORA Photography Website ",
    "background: #c6a77b; color: black; padding: 12px; font-size: 16px; font-weight: bold;"
);

console.log("Welcome to LUMORA - Capturing Moments. Creating Memories.");
