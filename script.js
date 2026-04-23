const images = [
    'images/mountains.png',
    'images/ocean.png',
    'images/forest.png'
];

let currentIndex = 0;
let autoSlideInterval;

const sliderImage = document.getElementById('sliderImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const autoSlideCheckbox = document.getElementById('autoSlideCheckbox');

function nextImage() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    sliderImage.src = images[currentIndex];
}

function prevImage() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    sliderImage.src = images[currentIndex];
}

nextBtn.addEventListener('click', () => {
    nextImage();
});

prevBtn.addEventListener('click', () => {
    prevImage();
});

autoSlideCheckbox.addEventListener('change', () => {
    if (autoSlideCheckbox.checked) {
        autoSlideInterval = setInterval(nextImage, 2000);
    } else {
        clearInterval(autoSlideInterval);
    }
});
