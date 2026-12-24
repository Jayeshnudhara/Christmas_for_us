
// ==========================================
// THE MEMORY CINEMA
// Interactive JavaScript
// ==========================================


// 1. SCROLL PROGRESS

// ==========================================
// 1. SCROLL-CONTROLLED FILM ANIMATION
// ==========================================

const progressBar = document.getElementById("progressBar");
const filmStrip = document.getElementById("filmStrip");
const filmReelTrack = document.getElementById("filmReelTrack");
const filmFrames = document.querySelectorAll(".film-frame");
const filmJourney = document.getElementById("filmJourney");

function updateScrollProgress() {

    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const pageProgress = pageHeight > 0
        ? window.scrollY / pageHeight
        : 0;

    // Top progress indicator
    progressBar.style.width = (pageProgress * 100) + "%";

    // Calculate how far through the film journey we are
    const journeyTop =
        filmJourney.getBoundingClientRect().top + window.scrollY;

    const journeyHeight = filmJourney.offsetHeight;

    const journeyScrollable = Math.max(
        1,
        journeyHeight - window.innerHeight
    );

    const journeyProgress = Math.max(
        0,
        Math.min(1, (window.scrollY - journeyTop) / journeyScrollable)
    );

    // Move the film frames with the scroll position
    if (filmReelTrack && filmStrip) {

        if (window.innerWidth > 700) {

            const maxTravel = Math.max(
                0,
                filmReelTrack.scrollHeight - filmStrip.clientHeight
            );

            filmReelTrack.style.transform =
                `translateY(-${maxTravel * journeyProgress}px)`;

        } else {

            const maxTravel = Math.max(
                0,
                filmReelTrack.scrollWidth - filmStrip.clientWidth
            );

            filmReelTrack.style.transform =
                `translateX(-${maxTravel * journeyProgress}px)`;

        }
    }
}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

window.addEventListener("resize", updateScrollProgress);

window.addEventListener("load", updateScrollProgress);


// ==========================================
// 2. HIGHLIGHT THE CURRENT FILM FRAME
// ==========================================

const sceneFrameMap = [
    { selector: ".scene-one", frame: 0 },
    { selector: ".scene-two", frame: 1 },
    { selector: ".scene-three", frame: 2 },
    { selector: ".scene-four", frame: 3 },
    { selector: ".thought-scene", frame: 4 },
    { selector: ".scene-six", frame: 5 },
    { selector: ".gallery-scene", frame: 5 },
    { selector: ".final-scene", frame: 6 },
    { selector: ".end-credits", frame: 6 }
];

const sceneObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const frameIndex = Number(
                    entry.target.dataset.frameIndex
                );

                filmFrames.forEach((frame, index) => {

                    frame.classList.toggle(
                        "active",
                        index === frameIndex
                    );

                });

            }

        });

    },

    {
        threshold: 0.15,
        rootMargin: "-40% 0px -40% 0px"
    }

);

sceneFrameMap.forEach(scene => {

    const element = document.querySelector(scene.selector);

    if (element) {

        element.dataset.frameIndex = scene.frame;

        sceneObserver.observe(element);

    }

});


// Initial state
if (filmFrames.length > 0) {
    filmFrames[0].classList.add("active");
}

updateScrollProgress();



// 2. START THE FILM BUTTON

// 2. START THE FILM BUTTON

const startFilmButton = document.getElementById("startFilm");
startFilmButton.addEventListener("click", () => {

    filmJourney.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// 3. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 4. PHOTO LIGHTBOX

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

const memoryPhotos = document.querySelectorAll(".memory-photo");

memoryPhotos.forEach(photo => {

    photo.addEventListener("click", () => {

        if (!photo.complete || photo.naturalWidth === 0) {
            return;
        }

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;

        lightboxCaption.textContent =
            photo.dataset.caption || "";

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

    lightboxImage.src = "";

}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// 5. PREVENT BROKEN IMAGE ICONS

memoryPhotos.forEach(photo => {

    photo.addEventListener("error", () => {

        photo.style.opacity = "0.25";

        photo.style.cursor = "default";

    });

});
