const img = document.querySelector("#img");

const imgList = [
    "arashiyama-bamboo-path.png",
    "mount-fuji-cherry-blossoms.png",
    "okinawa-beach-paradise.png",
];

let currentIndex = 0;

img.addEventListener("click", changeImg);

function changeImg() {
    currentIndex++;
    if (currentIndex === imgList.length) {
        currentIndex = 0;
    }
    img.src = `images/${imgList[currentIndex]}`;
}
