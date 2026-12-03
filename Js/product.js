// navbar

// MOBILE MENU
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// DROPDOWN MENU
function toggleDropdown() {
    document.getElementById("dropdownMenu").classList.toggle("show");
}

// navbar ends

// card code starts


document.addEventListener("DOMContentLoaded", function () {

    // NAVBAR

    window.toggleMenu = function () {
        const nav = document.getElementById("navLinks");

        if (nav) {
            nav.classList.toggle("active");
        }
    };

    window.toggleDropdown = function () {
        const dropdown = document.getElementById("dropdownMenu");

        if (dropdown) {
            dropdown.classList.toggle("show");
        }
    };


    // GET HTML ELEMENTS

    const watchModal = document.getElementById("watchModal");
    const cartModal = document.getElementById("cartModal");

    const modalImage = document.getElementById("modalImage");
    const modalName = document.getElementById("modalName");
    const modalDescription = document.getElementById("modalDescription");
    const modalPrice = document.getElementById("modalPrice");

    const closeModal = document.getElementById("closeModal");
    const addCart = document.getElementById("addCart");
    const buyNow = document.getElementById("buyNow");

    const cartMessage = document.getElementById("cartMessage");

    const openCart = document.getElementById("openCart");
    const closeCart = document.getElementById("closeCart");

    const cartItemsContainer = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    const checkoutBtn = document.getElementById("checkoutBtn");


    // CART DATA

    let cart = [];
    let selectedWatch = null;


    // FORMAT PRICE

    function formatPrice(price) {
        return "Rs. " + price.toLocaleString("en-PK");
    }


    // OPEN WATCH DETAILS

    const detailButtons = document.querySelectorAll(".view-details");

    detailButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedWatch = {
                name: button.dataset.name,
                price: Number(button.dataset.price),
                image: button.dataset.image,
                description: button.dataset.description
            };

            modalName.textContent = selectedWatch.name;

            modalImage.src = selectedWatch.image;
            modalImage.alt = selectedWatch.name;

            modalDescription.textContent = selectedWatch.description;

            modalPrice.textContent = formatPrice(selectedWatch.price);

            cartMessage.textContent = "";

            watchModal.style.display = "flex";

        });

    });


    // CLOSE DETAILS POPUP

    function closeDetails() {
        watchModal.style.display = "none";
    }

    closeModal.addEventListener("click", closeDetails);


    // ADD TO CART

    function updateCart() {

        cartCount.textContent = cart.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);

        displayCart();

    }


    addCart.addEventListener("click", function () {

        if (!selectedWatch) return;

        const existingItem = cart.find(function (item) {
            return item.name === selectedWatch.name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                ...selectedWatch,
                quantity: 1
            });
        }

        updateCart();

        cartMessage.textContent =
            selectedWatch.name + " added to your cart!";

    });


    // DISPLAY CART

    function displayCart() {

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {

            cartItemsContainer.innerHTML =
                '<p class="empty-cart">Your shopping cart is empty.</p>';

        }

        let total = 0;

        cart.forEach(function (item, index) {

            total += item.price * item.quantity;

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const name = document.createElement("h4");
            name.textContent = item.name;

            const price = document.createElement("p");
            price.textContent = formatPrice(item.price);

            const quantity = document.createElement("p");
            quantity.textContent = "Quantity: " + item.quantity;

            const removeButton = document.createElement("button");
            removeButton.className = "remove-btn";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                cart.splice(index, 1);
                updateCart();
            });

            info.append(name, price, quantity);

            cartItem.append(image, info, removeButton);

            cartItemsContainer.appendChild(cartItem);

        });

        cartTotal.textContent = formatPrice(total);

    }


    // OPEN CART

    openCart.addEventListener("click", function () {

        updateCart();

        cartModal.style.display = "flex";

    });


    // CLOSE CART

    closeCart.addEventListener("click", function () {

        cartModal.style.display = "none";

    });


    // BUY NOW

    buyNow.addEventListener("click", function () {

        if (!selectedWatch) return;

        alert(
            "Thank you for shopping with Alberto Watch Company!\n\n" +
            "Watch: " + selectedWatch.name + "\n" +
            "Price: " + formatPrice(selectedWatch.price) +
            "\n\nYour selection is ready for checkout."
        );

    });


    // CHECKOUT

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {

            alert("Your cart is empty!");
            return;

        }

        let total = cart.reduce(function (sum, item) {
            return sum + (item.price * item.quantity);
        }, 0);

        alert(
            "Thank you for shopping with Alberto Watch Company!\n\n" +
            "Total Amount: " + formatPrice(total) +
            "\n\nYour cart is ready for checkout."
        );

    });


    // CLICK OUTSIDE POPUPS TO CLOSE

    watchModal.addEventListener("click", function (event) {

        if (event.target === watchModal) {
            closeDetails();
        }

    });

    cartModal.addEventListener("click", function (event) {

        if (event.target === cartModal) {
            cartModal.style.display = "none";
        }

    });


    // ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            watchModal.style.display = "none";
            cartModal.style.display = "none";

        }

    });


    // INITIAL CART DISPLAY

    updateCart();

});

// card code ends