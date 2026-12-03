// nav bar code

function toggleMenu() {

    let navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}


// DROPDOWN MENU


function toggleDropdown() {

    let dropdown = document.getElementById("dropdownMenu");

    dropdown.classList.toggle("show");

}


// CLOSE DROPDOWN ON OUTSIDE CLICK


document.addEventListener("click", function(event) {

    let dropdown = document.getElementById("dropdownMenu");

    let button = document.querySelector(".drop-btn");

    if (!dropdown.contains(event.target) &&
        !button.contains(event.target)) {

        dropdown.classList.remove("show");

    }

});
//navbar code end

// store location code


// GET HTML ELEMENTS

const searchInput = document.getElementById("storeSearch");
const searchButton = document.getElementById("searchBtn");
const storeCards = document.querySelectorAll(".store-card");
const noResults = document.getElementById("noResults");
const searchMessage = document.getElementById("searchMessage");

// SEARCH FUNCTION

function searchStores() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let foundStores = 0;

    storeCards.forEach(function (card) {

        const storeName = card.dataset.name.toLowerCase();
        const storeArea = card.dataset.area.toLowerCase();

        if (
            storeName.includes(searchValue) ||
            storeArea.includes(searchValue)
        ) {

            card.style.display = "block";
            foundStores++;

        } else {

            card.style.display = "none";

        }

    });

    // SHOW MESSAGE

    if (foundStores === 0) {

        noResults.style.display = "block";
        searchMessage.textContent = "No matching stores found.";

    } else {

        noResults.style.display = "none";

        if (searchValue === "") {
            searchMessage.textContent = "";
        } else {
            searchMessage.textContent =
                foundStores + " store(s) found.";
        }

    }

}

// SEARCH BUTTON CLICK

searchButton.addEventListener("click", searchStores);

// SEARCH WHILE TYPING

searchInput.addEventListener("input", searchStores);

// PRESS ENTER TO SEARCH

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchStores();
    }

});
