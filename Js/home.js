
// OPEN AND CLOSE MOBILE MENU
function toggleMenu() {

    let menu = document.getElementById("navLinks");

    menu.classList.toggle("show");

}


// OPEN AND CLOSE DROPDOWN
function toggleDropdown() {

    let dropdown = document.getElementById("dropdownMenu");

    dropdown.classList.toggle("show");

}

// carousel code


let currentWatch = 0;

const watchSlides = document.querySelectorAll(".watch-slide");
const watchDots = document.querySelectorAll(".carousel-dot");

function showWatch(index) {

    watchSlides.forEach(slide => {
        slide.classList.remove("active", "prev", "next");
    });

    watchDots.forEach(dot => {
        dot.classList.remove("active");
    });

    currentWatch = (index + watchSlides.length) % watchSlides.length;

    let previousWatch =
        (currentWatch - 1 + watchSlides.length) % watchSlides.length;

    let nextWatch =
        (currentWatch + 1) % watchSlides.length;

    watchSlides[currentWatch].classList.add("active");
    watchSlides[previousWatch].classList.add("prev");
    watchSlides[nextWatch].classList.add("next");

    watchDots[currentWatch].classList.add("active");
}

function changeWatch(direction) {
    showWatch(currentWatch + direction);
}

function goToWatch(index) {
    showWatch(index);
}

// Click side previews to change watch

watchSlides.forEach((slide, index) => {

    slide.addEventListener("click", function () {

        if (slide.classList.contains("prev") ||
            slide.classList.contains("next")) {

            showWatch(index);

        }

    });

});

// Initialize carousel

showWatch(0);



// carousel code end

// cards code


// WATCH DETAILS POPUP

const watchModal = document.getElementById("watchModal");

const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");

const modalName = document.getElementById("modalName");

const modalPrice = document.getElementById("modalPrice");

const addCart = document.getElementById("addCart");

const buyNow = document.getElementById("buyNow");

const cartMessage = document.getElementById("cartMessage");

let selectedWatch = {};

let cart = [];


// OPEN POPUP

document.querySelectorAll(".view-details").forEach(button => {

    button.addEventListener("click", function () {

        selectedWatch = {
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image
        };

        modalImage.src = selectedWatch.image;

        modalName.textContent = selectedWatch.name;

        modalPrice.textContent =
            "Rs. " + selectedWatch.price.toLocaleString("en-PK");

        cartMessage.textContent = "";

        watchModal.classList.add("active");

    });

});


// CLOSE POPUP

closeModal.addEventListener("click", function () {

    watchModal.classList.remove("active");

});


// CLOSE WHEN CLICKING OUTSIDE

watchModal.addEventListener("click", function (event) {

    if (event.target === watchModal) {
        watchModal.classList.remove("active");
    }

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        watchModal.classList.remove("active");
    }

});


// ADD TO CART

addCart.addEventListener("click", function () {

    cart.push(selectedWatch);

    cartMessage.textContent =
        selectedWatch.name + " successfully added to cart!";

});


// BUY NOW

buyNow.addEventListener("click", function () {

    alert(
        "You selected " + selectedWatch.name +
        "\nPrice: Rs. " +
        selectedWatch.price.toLocaleString("en-PK") +
        "\n\nCheckout system will be connected here!"
    );

});
// cards code
