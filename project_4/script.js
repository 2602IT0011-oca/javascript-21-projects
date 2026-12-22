const diceInput = document.querySelector("#dice-input");
const btn = document.querySelector("#btn");
const diceWrapper = document.querySelector("#dice-wrapper");
const result = document.querySelector("#result");
const zoromeText = document.querySelector("#zorome");

let count = 0;
let diceNumberLists = [];

btn.addEventListener("click", createAccordingToInput);

function createDice() {
    let randomNumber = Math.floor(Math.random() * 6);
    let diceNumber = randomNumber + 1;
    const newDice = document.createElement("div");
    const numberText = document.createElement("p");
    newDice.classList = "dice";
    newDice.appendChild(numberText);
    numberText.textContent = `${randomNumber + 1}`;
    count += randomNumber + 1;
    diceNumberLists.push(diceNumber);
    diceWrapper.appendChild(newDice);
}

function createAccordingToInput() {
    count = 0;
    diceWrapper.replaceChildren();
    diceNumberLists = [];
    console.log(diceNumberLists);
    if (diceInput.value === 0) {
        return;
    }

    if (diceInput.value > 0 && diceInput.value <= 9) {
        for (let i = 0; i < diceInput.value; i++) {
            createDice();
        }
        const checkNumber = diceNumberLists[0];
        for (let i = 1; i < diceNumberLists.length; i++) {
            if (diceNumberLists[i] === checkNumber) {
                zoromeText.textContent = "ゾロ目";
            } else {
                zoromeText.textContent = "";
            }
        }
        result.textContent = `合計 : ${count}`;
        result.style.color = "rgb(44, 44, 44)";
    } else {
        result.style.color = "red";
        result.textContent = "1から9以内の数字を選んでください";
    }
}
