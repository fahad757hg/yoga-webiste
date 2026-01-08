let images = ["images/banner1.jpg", "images/banner2.jpg"];
let i = 0;

function slider() {
    document.getElementById("slide").src = images[i];
    i = (i + 1) % images.length;
}

setInterval(slider, 3000);
