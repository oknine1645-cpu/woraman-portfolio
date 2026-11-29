
// ==============================
// MOBILE MENU
// ==============================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.textContent = isOpen ? "×" : "☰";

});

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// ==============================
// PROJECT FILTER
// ==============================

const filters = document.querySelectorAll(".filter");
const workCards = document.querySelectorAll(".work-card");

filters.forEach(button => {

    button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
    );

    button.addEventListener("click", () => {

        filters.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        const filter = button.dataset.filter;

        workCards.forEach(card => {

            const categories = card.dataset.category.split(" ");

            card.hidden = !(
                filter === "all" ||
                categories.includes(filter)
            );

        });

    });

});


// ==============================
// IMAGE LIGHTBOX
// ==============================

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".image-wrap").forEach(image => {

    image.addEventListener("click", () => {

        lightboxImage.src = image.dataset.image;

        lightboxImage.alt = image.querySelector("img").alt;

        lightbox.showModal();

        document.body.style.overflow = "hidden";

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.close();

});

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        lightbox.close();

    }

});

lightbox.addEventListener("close", () => {

    document.body.style.overflow = "";

    lightboxImage.removeAttribute("src");

});


// ==============================
// SCROLL ANIMATION
// ==============================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08
    });

    document.querySelectorAll(
        ".section-heading, .work-info, .video-card, " +
        ".about-content, .about-title, .contact-card"
    ).forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


// ==============================
// PLAY ONE VIDEO AT A TIME
// ==============================

const videos = document.querySelectorAll("video");

videos.forEach(video => {

    video.addEventListener("play", () => {

        videos.forEach(otherVideo => {

            if (otherVideo !== video) {

                otherVideo.pause();

            }

        });

    });

});
