
document.addEventListener("DOMContentLoaded", () => {

    // -----------------------------------
    // 1. FLOATING RETRO DECORATIONS
    // -----------------------------------

    const decorationContainer = document.getElementById("floatingDecorations");

    const symbols = ["★", "✦", "✧", "✿", "♥", "✴"];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function createDecoration() {
        if (!decorationContainer || reducedMotion) return;

        const decoration = document.createElement("span");

        decoration.classList.add("floating-symbol");

        decoration.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        decoration.style.left = Math.random() * 100 + "vw";
        decoration.style.animationDuration =
            (Math.random() * 5 + 7) + "s";

        decoration.style.fontSize =
            (Math.random() * 15 + 12) + "px";

        decorationContainer.appendChild(decoration);

        setTimeout(() => {
            decoration.remove();
        }, 13000);
    }

    if (decorationContainer && !reducedMotion) {
        setInterval(createDecoration, 1200);
    }


    // -----------------------------------
    // 2. POPCORN BUTTON
    // -----------------------------------

    const popcornButton = document.getElementById("popcornButton");
    const popcornResponse = document.getElementById("popcornResponse");

    const popcornMessages = [
        "🍿 Popcorn secured. Let the drama begin.",
        "🍿 Front-row seats reserved. Emotional investment: zero.",
        "🍿 Please proceed. The entertainment department is ready.",
        "🍿 Plot twist detected. Increasing popcorn supply.",
        "🍿 No comments. Just snacks and observation.",
        "🍿 The situation is getting interesting. Continue."
    ];

    if (popcornButton && popcornResponse) {
        popcornButton.addEventListener("click", () => {

            const randomMessage =
                popcornMessages[
                    Math.floor(Math.random() * popcornMessages.length)
                ];

            popcornResponse.textContent = randomMessage;

            popcornButton.textContent = "MORE POPCORN 🍿";
        });
    }


    // -----------------------------------
    // 3. MANIFESTATION HEADQUARTERS
    // -----------------------------------

    const manifestButton = document.getElementById("manifestButton");
    const manifestationStatus = document.getElementById("manifestationStatus");

    const manifestationMessages = [
        "> Request sent to the universe. Processing...",
        "> The universe has acknowledged the subject.",
        "> Confidence detected. Outcome pending.",
        "> Reality is being politely informed.",
        "> Request approved. Apparently, again.",
        "> The universe says: 'We know. We know.'"
    ];

    if (manifestButton && manifestationStatus) {

        manifestButton.addEventListener("click", () => {

            manifestationStatus.textContent =
                "> Sending request to the universe...";

            manifestButton.disabled = true;
            manifestButton.textContent = "CONNECTING...";

            setTimeout(() => {

                const randomMessage =
                    manifestationMessages[
                        Math.floor(Math.random() * manifestationMessages.length)
                    ];

                manifestationStatus.textContent = randomMessage;

                manifestButton.disabled = false;
                manifestButton.textContent = "SEND ANOTHER REQUEST ✧";

            }, 1000);

        });

    }


    // -----------------------------------
    // 4. CHRISTMAS PRESENT
    // -----------------------------------

    const giftButton = document.getElementById("giftButton");
    const giftMessage = document.getElementById("giftMessage");
    const christmasGift = document.getElementById("christmasGift");

    if (giftButton && giftMessage && christmasGift) {

        giftButton.addEventListener("click", () => {

            const isVisible = giftMessage.classList.toggle("show");

            giftButton.textContent = isVisible
                ? "CLOSE YOUR MESSAGE"
                : "OPEN YOUR CHRISTMAS MESSAGE";

            christmasGift.classList.toggle("gift-open", isVisible);

        });

    }


    // -----------------------------------
    // 5. SMOOTH SCROLLING
    // -----------------------------------

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });
            }

        });

    });


    // -----------------------------------
    // 6. MAGAZINE COVER ENTRANCE
    // -----------------------------------

    const magazineCover = document.querySelector(".magazine-cover");

    if (magazineCover && !reducedMotion) {

        magazineCover.addEventListener("mouseenter", () => {
            magazineCover.style.transform = "rotate(0deg) scale(1.03)";
        });

        magazineCover.addEventListener("mouseleave", () => {
            magazineCover.style.transform = "rotate(2deg)";
        });

    }


    // -----------------------------------
    // 7. CONSOLE WELCOME MESSAGE
    // -----------------------------------

    console.log(
        "%c THE DAKSH DEPARTMENT ",
        "background: #f4c34e; color: #38251b; font-size: 20px; font-weight: bold; padding: 10px;"
    );

    console.log(
        "%c Subject successfully located. Scrolling activity detected.",
        "color: #bd3c2d; font-size: 13px;"
    );

});
