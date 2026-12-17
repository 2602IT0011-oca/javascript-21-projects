const letterCount = document.querySelector("#letter-count");
const textInput = document.querySelector("#text-input");

textInput.addEventListener("input", () => {
    letterCount.textContent = textInput.value.length;
});
