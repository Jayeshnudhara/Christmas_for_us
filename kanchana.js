
document.addEventListener("DOMContentLoaded", () => {

    // --------------------------------
    // 1. GENTLE FALLING ROSE PETALS
    // --------------------------------

    const petalContainer = document.getElementById("petalContainer");

    function createPetal() {
        if (!petalContainer) return;

        const petal = document.createElement("span");
        petal.classList.add("petal");

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration = (Math.random() * 5 + 7) + "s";
        petal.style.opacity = Math.random() * 0.4 + 0.2;
        petal.style.transform = `rotate(${Math.random() * 360}deg)`;

        const size = Math.random() * 9 + 7;
        petal.style.width = size + "px";
        petal.style.height = size * 1.4 + "px";

        petalContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 13000);
    }

    // Keep the petals subtle rather than overwhelming the page.
    if (petalContainer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(createPetal, 1100);
    }


    // --------------------------------
    // 2. COLLECTION CARD MESSAGES
    // --------------------------------

    const messageButtons = document.querySelectorAll(".reveal-message");

    messageButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".collection-card");
            if (!card) return;

            const message = card.dataset.message;

            if (!message) return;

            const alreadyOpen = card.querySelector(".personal-message");

            if (alreadyOpen) {
                alreadyOpen.remove();
                button.textContent = "Discover the little note";
                return;
            }

            const note = document.createElement("p");
            note.classList.add("personal-message");
            note.textContent = message;

            note.style.marginTop = "18px";
            note.style.padding = "15px";
            note.style.background = "#f8eee8";
            note.style.color = "#761f38";
            note.style.fontFamily = "'Cormorant Garamond', serif";
            note.style.fontSize = "19px";
            note.style.lineHeight = "1.5";
            note.style.animation = "fadeIn 0.5s ease";

            card.querySelector(".collection-info").appendChild(note);

            button.textContent = "Close little note";
        });
    });


    // --------------------------------
    // 3. OPEN THE CHRISTMAS LETTER
    // --------------------------------

    const openLetterButton = document.getElementById("openLetter");
    const envelopeContainer = document.getElementById("envelopeContainer");

    if (openLetterButton && envelopeContainer) {
        openLetterButton.addEventListener("click", () => {

            const isOpen = envelopeContainer.classList.toggle("open");

            openLetterButton.textContent = isOpen
                ? "Close the letter"
                : "Open your letter";

        });
    }


    // --------------------------------
    // 4. SMOOTH SCROLL NAVIGATION
    // --------------------------------

    document.querySelectorAll('.boutique-nav a, .discover-button').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // --------------------------------
    // 5. FADE-IN SECTIONS ON SCROLL
    // --------------------------------

    const animatedElements = document.querySelectorAll(
        ".collection-card, .portrait-frame, .christmas-message, .letter-section .section-heading"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        animatedElements.forEach(element => {
            element.classList.add("reveal-on-scroll");
            observer.observe(element);
        });
    } else {
        animatedElements.forEach(element => {
            element.classList.add("visible");
        });
    }

});
