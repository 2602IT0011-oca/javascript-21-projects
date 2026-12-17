const square = document.getElementById("square");
const btn = document.getElementById("btn");

const colorList = [
    "#FF0000",
    "#FF7F00",
    "#FFFF00",
    "#00FF00",
    "#0000FF",
    "#4B0082",
    "#9400D3",
];

btn.addEventListener("click", () => {
    let randomColorIndex = Math.floor(Math.random() * colorList.length);
    square.style.background = `${colorList[randomColorIndex]}`;
});
