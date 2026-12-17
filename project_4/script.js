const diceInput = document.querySelector("#dice-input");
const btn = document.querySelector("#btn");
const diceWrapper = document.querySelector("#dice-wrapper");
const result = document.querySelector("#result");

let count = 0;

btn.addEventListener("click", createAccordingToInput);

function createDice() {
    let randomNumber = Math.floor(Math.random() * 6);
    const newDice = document.createElement("div");
    const numberText = document.createElement("p");
    newDice.classList = "dice";
    newDice.appendChild(numberText);
    numberText.textContent = `${randomNumber + 1}`;
    count += randomNumber + 1;
    diceWrapper.appendChild(newDice);
}

function createAccordingToInput() {
    count = 0;
    diceWrapper.replaceChildren();
    if (diceInput.value === 0) {
        return;
    }

    if (diceInput.value > 0 && diceInput.value <= 9) {
        for (let i = 0; i < diceInput.value; i++) {
            createDice();
        }
        result.textContent = `合計 : ${count}`;
        result.style.color = "rgb(44, 44, 44)";
    } else {
        result.style.color = "red";
        result.textContent = "1から9以内の数字を選んでください";
    }
}
