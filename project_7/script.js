const clock = document.querySelector("#clock");
const colors = [
    { background: "#F5F5F5", color: "#2C2C2C" },
    { background: "#FCE7F3", color: "#9D174D" },
    { background: "#FDE68A", color: "#78350F" },
    { background: "#D1FAE5", color: "#065F46" },
    { background: "#182A46", color: "#BFE3FF" },
    { background: "#4C1D95", color: "#EDE9FE" },
    { background: "#431407", color: "#FDBA74" },
];

setInterval(updateClock, 1000);

function updateClock() {
    const date = new Date();
    const [hours, minutes, seconds] = [
        date.getHours(),
        date.getMinutes(),
        date.getSeconds(),
    ];
    clock.textContent = `
        ${String(hours).padStart(2, "0")} : ${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}
    `;

    let randomColorIndex = Math.floor(Math.random() * (colors.length - 1)) + 1;

    if (seconds % 3 === 0 || String(seconds).includes("3")) {
        document.body.style.color = `${colors[randomColorIndex].color}`;
        document.body.style.background = `${colors[randomColorIndex].background}`;
    } else {
        document.body.style.color = `${colors[0].color}`;
        document.body.style.background = `${colors[0].background}`;
    }
}

updateClock();
