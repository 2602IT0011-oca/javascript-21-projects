const square = document.querySelector("#square");

let scale = 1;

square.addEventListener("wheel", (e) => {
    e.preventDefault();

    // console.log(e.deltaY);
    scale += e.deltaY * -0.01;

    // 四角のサイズを制限する
    scale = Math.min(Math.max(0.125, scale), 3);

    square.style.transform = `scale(${scale})`;
});
