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