let yesSize = 1;
let noSize = 1;

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const card = document.getElementById("card");
const yesMessage = document.getElementById("yesMessage");

yesBtn.addEventListener("click", () => {
    // Show message
    card.classList.add("hidden");
    yesMessage.classList.remove("hidden");
});

noBtn.addEventListener("click", () => {
    noSize -= 0.15;
    yesSize += 0.15;

    if (noSize <= 0.3) {
        noBtn.style.display = "none";
    } else {
        noBtn.style.transform = `scale(${noSize})`;
        yesBtn.style.transform = `scale(${yesSize})`;
    }
});