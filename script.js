// array of image paths
let images = [
    "sip1.png",
    "sip2.png",
    "sip4.png",
    "sip5.png"

];

// current image index
let currentIndex = 0;

// select the image element

let slider = document.getElementById("slider");

// function to change image

function changeImage() {

    slider.style.opacity = 0; // start fade out

    setTimeout(() => {

        // update image source

        currentIndex = (currentIndex + 1) % images.length;

        // image change

        slider.src = images[currentIndex];

        // fade in

        slider.style.opacity = 1;

    }, 500); // duration of fade out
}

// change image every 3 seconds
 setInterval(changeImage, 3000);

const footer = document.querySelector('.foot');
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + window.innerHeight;
    const footerPosition = document.body.offsetHeight - footer.offsetHeight / 2;

    if (scrollPosition >= footerPosition) {
        footer.classList.add('visible');
    } else{
        footer.classList.remove('visible');
    }
});