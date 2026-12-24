
document.addEventListener("DOMContentLoaded", () => {

    // EXISTENTIAL CRISIS: ACCESS DENIED
    const crisisButton = document.getElementById("crisisButton");
    const crisisResponse = document.getElementById("crisisResponse");

    const rejectionMessages = [
        "ACCESS DENIED. PLEASE DISCUSS SOMETHING ELSE.",
        "ERROR 404: INTEREST IN EXISTENTIAL CRISES NOT FOUND.",
        "THIS TOPIC IS NOT ON THE GUEST LIST.",
        "PLEASE REPLACE THIS CONVERSATION WITH A CONCERT PLAN.",
        "CONNECTION TERMINATED. MUSIC IS NOW PLAYING."
    ];

    if (crisisButton && crisisResponse) {
        crisisButton.addEventListener("click", () => {
            const randomMessage = rejectionMessages[
                Math.floor(Math.random() * rejectionMessages.length)
            ];

            crisisResponse.textContent = randomMessage;
            crisisResponse.classList.remove("show");

            // Restart the reveal animation
            void crisisResponse.offsetWidth;
            crisisResponse.classList.add("show");
        });
    }


    // CHRISTMAS GIFT REVEAL
    const giftButton = document.getElementById("giftButton");
    const giftMessage = document.getElementById("giftMessage");

    if (giftButton && giftMessage) {
        giftButton.addEventListener("click", () => {
            giftMessage.classList.toggle("show");

            if (giftMessage.classList.contains("show")) {
                giftButton.textContent = "CLOSE YOUR GIFT ↑";
                giftMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });
            } else {
                giftButton.textContent = "REVEAL YOUR GIFT";
            }
        });
    }


    // CONCERT RADAR PULSE
    const radarIcon = document.querySelector(".radar-icon");

    if (radarIcon) {
        radarIcon.addEventListener("click", () => {
            radarIcon.textContent = "♫";
            radarIcon.style.transform = "scale(1.35)";

            setTimeout(() => {
                radarIcon.textContent = "◉";
                radarIcon.style.transform = "";
            }, 500);
        });
    }


    // VINYL RECORD INTERACTION
    const vinyl = document.querySelector(".vinyl");

    if (vinyl) {
        vinyl.addEventListener("click", () => {
            vinyl.classList.toggle("paused");
            vinyl.style.animationPlayState =
                vinyl.style.animationPlayState === "paused"
                    ? "running"
                    : "paused";
        });

        vinyl.style.cursor = "pointer";
    }


    // REVEAL SECTIONS AS THEY ENTER THE SCREEN
    const revealElements = document.querySelectorAll(
        ".profile-layout, .radar-board, .formula-card, .crisis-box, .playlist-layout, .encore-content"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            element.classList.add("reveal-on-scroll");
            observer.observe(element);
        });
    }

    // SMOOTH SCROLL FOR INTERNAL LINKS
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", (event) => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});
