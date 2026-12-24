
const snowContainer = document.getElementById("snowContainer");

// CREATE SNOWFALL
function createSnowflakes() {
    const numberOfFlakes = 45;

    for (let i = 0; i < numberOfFlakes; i++) {
        const snowflake = document.createElement("span");

        snowflake.classList.add("snowflake");
        snowflake.innerHTML = "❄";

        snowflake.style.left = Math.random() * 100 + "%";
        snowflake.style.fontSize = (Math.random() * 10 + 7) + "px";
        snowflake.style.opacity = Math.random() * 0.6 + 0.2;
        snowflake.style.animationDuration = (Math.random() * 12 + 8) + "s";
        snowflake.style.animationDelay = (Math.random() * 10) + "s";

        snowContainer.appendChild(snowflake);
    }
}

createSnowflakes();


// GIFT CARD MODAL
const giftCards = document.querySelectorAll(".gift-card");
const modalFriendName = document.getElementById("modalFriendName");
const closeModal = document.getElementById("closeModal");
const secretCode = document.getElementById("secretCode");
const modalMessage = document.getElementById("modalMessage");

let selectedFriend = "";

giftCards.forEach(card => {
    card.addEventListener("click", () => {

        selectedFriend = card.dataset.friend;

        modalFriendName.textContent = selectedFriend + "'s little gift";

        modalMessage.textContent = "Made especially for you ♡";

        

        secretCode.value = "";

        setTimeout(() => secretCode.focus(), 200);
    });
});

