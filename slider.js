


var images = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
];

var imgElement = document.getElementById('image');
var currentIndex = 0;
var intervalId = null;

function showImage(index) {
    imgElement.src = images[index];
}
showImage(currentIndex);


function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}
function previousImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
}

document.querySelector('.next').addEventListener('click', nextImage);
document.querySelector('.previous').addEventListener('click', previousImage);

document.querySelector('.play').addEventListener('click', function () {
    if (!intervalId) {
        intervalId = setInterval(nextImage, 2000);
    }

});

document.querySelector('.stop').addEventListener('click', function () {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
});

